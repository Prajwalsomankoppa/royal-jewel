import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Star, ShoppingCart, ArrowLeft, User, ShieldCheck, Scale, Gem } from 'lucide-react';
import { UserRole } from '../types';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, getProductReviews, getProductRating, addReview, user } = useStore();
  
  const product = products.find(p => p.id === id);
  const reviews = product ? getProductReviews(product.id) : [];
  const averageRating = product ? getProductRating(product.id) : 0;

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-serif font-bold text-gray-800 mb-4">Product Not Found</h2>
        <p className="text-gray-500 mb-6">The item you are looking for might have been removed or does not exist.</p>
        <button 
          onClick={() => navigate('/catalog')}
          className="bg-gold-500 text-white px-6 py-2 rounded-full font-bold hover:bg-gold-700 transition"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    addReview(product.id, rating, comment);
    setReviewSubmitted(true);
    setShowReviewForm(false);
    setComment('');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-500 hover:text-gold-700 mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Catalog
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="bg-gray-100 h-[500px]">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-2">
                {product.category}
              </span>
              <h1 className="text-4xl font-serif font-bold text-deep-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center mb-6">
                <div className="flex text-gold-500 mr-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star 
                      key={star} 
                      size={20} 
                      fill={star <= averageRating ? "currentColor" : "none"} 
                      className={star <= averageRating ? "text-gold-500" : "text-gray-300"}
                    />
                  ))}
                </div>
                <span className="text-gray-500 text-sm">
                  {averageRating} ({reviews.length} reviews)
                </span>
              </div>

              {/* Product Specifications */}
              <div className="grid grid-cols-3 gap-4 mb-8 bg-gray-50 p-4 rounded-lg border border-gray-100">
                <div className="text-center border-r border-gray-200">
                  <div className="flex justify-center text-gold-700 mb-1">
                    <Gem size={20} />
                  </div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Material</p>
                  <p className="text-deep-900 font-bold">{product.material}</p>
                </div>
                <div className="text-center border-r border-gray-200">
                  <div className="flex justify-center text-gold-700 mb-1">
                    <ShieldCheck size={20} />
                  </div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Purity</p>
                  <p className="text-deep-900 font-bold">{product.purity}</p>
                </div>
                <div className="text-center">
                  <div className="flex justify-center text-gold-700 mb-1">
                    <Scale size={20} />
                  </div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Weight</p>
                  <p className="text-deep-900 font-bold">{product.weight}</p>
                </div>
              </div>

              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {product.description}
                <br /><br />
                Each piece is meticulously crafted to ensure the highest quality and an everlasting shine. 
                Perfect for special occasions or adding a touch of elegance to your daily wear.
              </p>

              <div className="flex items-center justify-between border-t border-gray-100 pt-8">
                <span className="text-3xl font-bold text-deep-900">
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)}
                </span>
                
                <button
                  onClick={() => addToCart(product)}
                  className="bg-deep-900 hover:bg-gold-500 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 flex items-center gap-3"
                >
                  <ShoppingCart size={20} /> Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
               <h3 className="text-xl font-serif font-bold text-deep-900 mb-4">Customer Reviews</h3>
               <div className="text-center py-6 border-b border-gray-100 mb-6">
                 <div className="text-6xl font-bold text-deep-900 mb-2">{averageRating}</div>
                 <div className="flex justify-center text-gold-500 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        size={24} 
                        fill={star <= averageRating ? "currentColor" : "none"} 
                        className={star <= averageRating ? "text-gold-500" : "text-gray-300"}
                      />
                    ))}
                 </div>
                 <p className="text-gray-500 text-sm">Based on {reviews.length} reviews</p>
               </div>

               {user && user.role === UserRole.CUSTOMER ? (
                 !reviewSubmitted ? (
                   <button 
                     onClick={() => setShowReviewForm(!showReviewForm)}
                     className="w-full bg-white border-2 border-deep-900 text-deep-900 font-bold py-3 rounded-lg hover:bg-deep-900 hover:text-white transition-colors"
                   >
                     Write a Review
                   </button>
                 ) : (
                   <div className="bg-green-50 text-green-700 p-4 rounded-lg text-center text-sm border border-green-200">
                     <ShieldCheck className="inline-block mb-1" size={18} />
                     <p>Thanks! Your review has been submitted for moderation.</p>
                   </div>
                 )
               ) : (
                 !user && (
                   <div className="text-center">
                     <p className="text-sm text-gray-500 mb-2">Please login to write a review</p>
                     <button 
                       onClick={() => navigate('/login')}
                       className="text-gold-700 font-bold hover:underline"
                     >
                       Login Now
                     </button>
                   </div>
                 )
               )}
             </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {showReviewForm && (
              <div className="bg-white p-6 rounded-xl shadow-md border border-gold-200 animate-fade-in mb-6">
                <h3 className="text-lg font-bold text-deep-900 mb-4">Write your review</h3>
                <form onSubmit={handleSubmitReview}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setRating(num)}
                          className="focus:outline-none transition-transform hover:scale-110"
                        >
                          <Star 
                            size={28} 
                            fill={num <= rating ? "#D4AF37" : "none"} 
                            className={num <= rating ? "text-gold-500" : "text-gray-300"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Review</label>
                    <textarea 
                      required
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent min-h-[100px]"
                      placeholder="Tell us what you liked or didn't like..."
                    />
                  </div>
                  <div className="flex justify-end gap-3">
                    <button 
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="bg-gold-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-gold-700 transition-colors"
                    >
                      Submit Review
                    </button>
                  </div>
                </form>
              </div>
            )}

            {reviews.length > 0 ? (
              reviews.map((review) => (
                <div key={review.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-100 p-2 rounded-full">
                        <User size={20} className="text-gray-500" />
                      </div>
                      <div>
                        <h4 className="font-bold text-deep-900 text-sm">{review.userName}</h4>
                        <span className="text-xs text-gray-500">{review.date}</span>
                      </div>
                    </div>
                    <div className="flex text-gold-500">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          fill={i < review.rating ? "currentColor" : "none"} 
                          className={i < review.rating ? "text-gold-500" : "text-gray-300"}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{review.comment}"</p>
                </div>
              ))
            ) : (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-100 border-dashed">
                <p className="text-gray-400">No reviews yet. Be the first to review this product!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;