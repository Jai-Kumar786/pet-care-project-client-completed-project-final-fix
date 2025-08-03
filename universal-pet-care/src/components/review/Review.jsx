import React, { useState } from "react";
import { UserType } from "../utils/utilities";
import UserImage from "../common/UserImage";
import RatingStars from "../rating/RatingStars";
import { updateReview } from "./ReviewService.js";

const Review = ({ review, userType, onReviewSubmit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [updatedFeedback, setUpdatedFeedback] = useState(review.feedback);
  const [updatedRating, setUpdatedRating] = useState(review.stars);

  const displayName =
      userType === UserType.PATIENT
          ? `You rated Dr. ${review.veterinarianName}`
          : `Reviewed by: ${review.patientName}`;

  const handleUpdateReview = async () => {
    try {
      const updatedReview = {
        stars: updatedRating,
        feedback: updatedFeedback,
      };

      await updateReview(review.id, updatedReview);

      setIsEditing(false);
      if (onReviewSubmit) {
        onReviewSubmit(); // Refresh the review list after update
      }
    } catch (error) {
      console.error("Failed to update review:", error);
    }
  };

  return (
      <div className='mb-4'>
        <div className='d-flex align-item-center me-5'>
          {userType === UserType.VET ? (
              <UserImage userId={review.patientId} userPhoto={review.patientImage} />
          ) : (
              <UserImage
                  userId={review.veterinarianId}
                  userPhoto={review.veterinarianImage}
              />
          )}

          <div>
            {isEditing ? (
                <>
                  <h5 className='title ms-3'>Edit your review:</h5>

                  <div className='mb-2'>
                    <label>Edit Rating:</label>
                    <input
                        type='number'
                        max='5'
                        min='1'
                        value={updatedRating}
                        onChange={(e) => {
                          const value = Math.min(Math.max(e.target.value, 1), 5); // Clamp value between 1 and 5
                          setUpdatedRating(value);
                        }}
                        className='form-control'
                    />
                  </div>

                  <textarea
                      className='form-control'
                      value={updatedFeedback}
                      onChange={(e) => setUpdatedFeedback(e.target.value)}
                      placeholder='Update your feedback'
                  />

                  <div className='mt-2'>
                    <button
                        className='btn btn-success me-2'
                        onClick={handleUpdateReview}
                    >
                      Save Changes
                    </button>
                    <button
                        className='btn btn-secondary'
                        onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </>
            ) : (
                <>
                  <div>
                    <h5 className='title ms-3'>
                      <RatingStars rating={review.stars} />
                    </h5>
                  </div>
                  <div className='mt-4'>
                    <p className='review-text ms-4'>{review.feedback}</p>
                  </div>
                  <div>
                    <p className='ms-4'>{displayName}</p>
                  </div>

                  {userType === UserType.PATIENT && (
                      <button
                          className='btn btn-outline-warning ms-4'
                          onClick={() => setIsEditing(true)}
                      >
                        Edit Review
                      </button>
                  )}
                </>
            )}
          </div>
        </div>
        <hr />
      </div>
  );
};

export default Review;
