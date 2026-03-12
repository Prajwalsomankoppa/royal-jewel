import { Product, Review, Order, User, UserRole, ReviewStatus } from '../types';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '../constants';
import { auth, db } from './firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  updateDoc,
  writeBatch,
  Timestamp,
} from 'firebase/firestore';

// ── Firestore Collection References ─────────────────────────────────────────
const COLLECTIONS = {
  USERS: 'users',
  PRODUCTS: 'products',
  ORDERS: 'orders',
  REVIEWS: 'reviews',
};

// ── Firestore availability flag ─────────────────────────────────────────────
// If Firestore fails, we flip this and use in-memory / mock data instead.
let firestoreAvailable = true;

// ── Seeding helpers ─────────────────────────────────────────────────────────

let _seeded = false;

async function seedIfEmpty() {
  if (_seeded || !firestoreAvailable) return;
  _seeded = true;

  try {
    // Seed products if the collection is empty
    const productsSnap = await getDocs(collection(db, COLLECTIONS.PRODUCTS));
    if (productsSnap.empty) {
      const batch = writeBatch(db);
      for (const p of MOCK_PRODUCTS) {
        const ref = doc(db, COLLECTIONS.PRODUCTS, p.id);
        batch.set(ref, {
          ...p,
          created_at: Timestamp.now(),
          updated_at: Timestamp.now(),
        });
      }
      await batch.commit();
      console.log('📦 Seeded products to Firestore');
    }

    // Seed reviews if empty
    const reviewsSnap = await getDocs(collection(db, COLLECTIONS.REVIEWS));
    if (reviewsSnap.empty) {
      const batch = writeBatch(db);
      for (const r of MOCK_REVIEWS) {
        const ref = doc(db, COLLECTIONS.REVIEWS, r.id);
        batch.set(ref, {
          ...r,
          created_at: Timestamp.fromDate(new Date(r.date)),
        });
      }
      await batch.commit();
      console.log('⭐ Seeded reviews to Firestore');
    }
  } catch (e) {
    console.warn('⚠️ Firestore seeding failed — using mock data locally.', e);
    firestoreAvailable = false;
    _seeded = false;
  }
}

// ── In-memory fallback storage (when Firestore is unavailable) ──────────────
let memProducts = [...MOCK_PRODUCTS];
let memReviews = [...MOCK_REVIEWS];
let memOrders: Order[] = [];

// ── Backend Service ─────────────────────────────────────────────────────────

export const backend = {

  // ── Auth Service ────────────────────────────────────────────────────────

  async register(name: string, email: string, password: string): Promise<User | { error: string }> {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name });

      const userData: User = {
        id: cred.user.uid,
        name,
        email,
        role: UserRole.CUSTOMER,
      };

      // Try to store in Firestore (non-blocking if it fails)
      try {
        await setDoc(doc(db, COLLECTIONS.USERS, cred.user.uid), {
          ...userData,
          phone: '',
          slug: email.split('@')[0].toLowerCase(),
          avatar: '',
          bio: '',
          locale: 'en-IN',
          created_at: Timestamp.now(),
          updated_at: Timestamp.now(),
          last_login: Timestamp.now(),
          email_validated: Timestamp.now(),
        });
      } catch (e) {
        console.warn('Firestore user profile write failed (auth still OK):', e);
      }

      return userData;
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        return { error: 'An account with this email already exists.' };
      }
      if (err.code === 'auth/weak-password') {
        return { error: 'Password must be at least 6 characters.' };
      }
      console.error('Register error:', err);
      return { error: err.message || 'Registration failed. Please try again.' };
    }
  },

  async login(email: string, password: string): Promise<User | null> {
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);

      // Try Firestore profile
      try {
        const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, cred.user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          // Update last_login (non-blocking)
          updateDoc(doc(db, COLLECTIONS.USERS, cred.user.uid), {
            last_login: Timestamp.now(),
          }).catch(() => {});
          return {
            id: cred.user.uid,
            name: data.name || cred.user.displayName || '',
            email: data.email || cred.user.email || '',
            role: data.role || UserRole.CUSTOMER,
          };
        }
      } catch (e) {
        console.warn('Firestore profile fetch failed, using Auth data:', e);
      }

      // Fallback: use Firebase Auth data directly
      return {
        id: cred.user.uid,
        name: cred.user.displayName || email.split('@')[0],
        email: cred.user.email || email,
        role: UserRole.CUSTOMER,
      };
    } catch (err: any) {
      console.error('Login error:', err.code, err.message);
      return null;
    }
  },

  async logout(): Promise<void> {
    await signOut(auth);
  },

  async getUserProfile(uid: string): Promise<User | null> {
    // Try Firestore first
    try {
      const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        return {
          id: uid,
          name: data.name,
          email: data.email,
          role: data.role || UserRole.CUSTOMER,
        };
      }
    } catch {
      // Firestore unavailable
    }

    // Fallback: use Firebase Auth currentUser data
    const currentUser = auth.currentUser;
    if (currentUser && currentUser.uid === uid) {
      return {
        id: uid,
        name: currentUser.displayName || currentUser.email?.split('@')[0] || 'User',
        email: currentUser.email || '',
        role: UserRole.CUSTOMER,
      };
    }

    return null;
  },

  // ── Product Service ─────────────────────────────────────────────────────

  async getProducts(): Promise<Product[]> {
    try {
      await seedIfEmpty();
      if (firestoreAvailable) {
        const snap = await getDocs(collection(db, COLLECTIONS.PRODUCTS));
        if (!snap.empty) {
          return snap.docs.map(d => {
            const data = d.data();
            return {
              id: d.id,
              name: data.name,
              category: data.category,
              price: data.price,
              image: data.image,
              rating: data.rating || 0,
              description: data.description || '',
              material: data.material || '',
              purity: data.purity || '',
              weight: data.weight || '',
            } as Product;
          });
        }
      }
    } catch (e) {
      console.warn('Firestore getProducts failed, using mock data:', e);
      firestoreAvailable = false;
    }
    // Fallback: return mock products
    return [...memProducts];
  },

  async addProduct(product: Product): Promise<void> {
    memProducts = [...memProducts, product];
    try {
      if (firestoreAvailable) {
        await setDoc(doc(db, COLLECTIONS.PRODUCTS, product.id), {
          ...product,
          created_at: Timestamp.now(),
          updated_at: Timestamp.now(),
        });
      }
    } catch (e) {
      console.warn('Firestore addProduct failed:', e);
    }
  },

  async removeProduct(id: string): Promise<void> {
    memProducts = memProducts.filter(p => p.id !== id);
    try {
      if (firestoreAvailable) {
        await deleteDoc(doc(db, COLLECTIONS.PRODUCTS, id));
      }
    } catch (e) {
      console.warn('Firestore removeProduct failed:', e);
    }
  },

  async updateProductPrice(productId: string, newPrice: number): Promise<void> {
    memProducts = memProducts.map(p => p.id === productId ? { ...p, price: newPrice } : p);
    try {
      if (firestoreAvailable) {
        await updateDoc(doc(db, COLLECTIONS.PRODUCTS, productId), {
          price: newPrice,
          updated_at: Timestamp.now(),
        });
      }
    } catch (e) {
      console.warn('Firestore updateProductPrice failed:', e);
    }
  },

  // ── Order Service ───────────────────────────────────────────────────────

  async getOrders(): Promise<Order[]> {
    try {
      if (firestoreAvailable) {
        const snap = await getDocs(collection(db, COLLECTIONS.ORDERS));
        return snap.docs.map(d => {
          const data = d.data();
          return {
            id: d.id,
            userId: data.userId,
            customerName: data.customerName,
            date: data.date,
            items: data.items || [],
            total: data.total,
            paymentMethod: data.paymentMethod,
            status: data.status,
            shippingAddress: data.shippingAddress,
          } as Order;
        });
      }
    } catch (e) {
      console.warn('Firestore getOrders failed:', e);
    }
    return [...memOrders];
  },

  async placeOrder(order: Order): Promise<string> {
    memOrders = [order, ...memOrders];
    try {
      if (firestoreAvailable) {
        await setDoc(doc(db, COLLECTIONS.ORDERS, order.id), {
          ...order,
          created_at: Timestamp.now(),
        });
      }
    } catch (e) {
      console.warn('Firestore placeOrder failed:', e);
    }
    return order.id;
  },

  // ── Review Service ──────────────────────────────────────────────────────

  async getReviews(): Promise<Review[]> {
    try {
      await seedIfEmpty();
      if (firestoreAvailable) {
        const snap = await getDocs(collection(db, COLLECTIONS.REVIEWS));
        if (!snap.empty) {
          return snap.docs.map(d => {
            const data = d.data();
            return {
              id: d.id,
              productId: data.productId,
              userId: data.userId,
              userName: data.userName,
              rating: data.rating,
              comment: data.comment,
              date: data.date,
              status: data.status || 'pending',
            } as Review;
          });
        }
      }
    } catch (e) {
      console.warn('Firestore getReviews failed:', e);
      firestoreAvailable = false;
    }
    return [...memReviews];
  },

  async addReview(review: Review): Promise<void> {
    memReviews = [review, ...memReviews];
    try {
      if (firestoreAvailable) {
        await setDoc(doc(db, COLLECTIONS.REVIEWS, review.id), {
          ...review,
          created_at: Timestamp.now(),
        });
      }
    } catch (e) {
      console.warn('Firestore addReview failed:', e);
    }
  },

  async moderateReview(reviewId: string, status: ReviewStatus): Promise<void> {
    if (status === 'rejected') {
      memReviews = memReviews.filter(r => r.id !== reviewId);
    } else {
      memReviews = memReviews.map(r => r.id === reviewId ? { ...r, status } : r);
    }
    try {
      if (firestoreAvailable) {
        if (status === 'rejected') {
          await deleteDoc(doc(db, COLLECTIONS.REVIEWS, reviewId));
        } else {
          await updateDoc(doc(db, COLLECTIONS.REVIEWS, reviewId), { status });
        }
      }
    } catch (e) {
      console.warn('Firestore moderateReview failed:', e);
    }
  },
};