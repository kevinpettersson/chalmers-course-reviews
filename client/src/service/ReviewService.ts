import axios from "axios";
import { AuthService } from "./AuthUsers";
import type { Review } from "@/model/course.model";
const URL : string = import.meta.env.VITE_BASE_URL;
const API_URL : string= URL + '/course';
const save_URL: string = API_URL+ "/saveReview";
const delete_URL: string = API_URL+ "/deleteReview";

export interface Message{
    message: string 
    profile_name: string
    token? : string  
}
/**
 * Saves a review for the authenticated user.
 * @param review Review data to create or update.
 * @returns Success/error message from the API, or null on unknown failure.
 */

export async function saveReview(review: Review): Promise<string | null> {
      const userToken = AuthService.getInstance()
      const token = userToken.getToken()

        if (!token) {
        throw new Error("No authentication token found.");
    }
try {
        const response = await axios.post(save_URL, review, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data.message;
        
    } catch (err: any) {
          if (err.response) {
            console.error('Server error:', err.response.data);
            return err.response.data 
        } else if (err.request) {
            console.error('No response received', err.request);
            return err.request.data
        } else {
            console.error('Error', err.message);
        }
        return null;
    }
    
    
}

/**
 * Deletes a review for the authenticated user.
 * @param review Review identity data used for deletion.
 * @returns API success message, or undefined if the request fails.
 */
export async function deleteReview (review: Review): Promise<String|void> {
    const userToken = AuthService.getInstance();
    const token = userToken.getToken();

    if (!token) {
        throw new Error("No authentication token found")
    }
    try {
        const del = await axios.delete(delete_URL, { 
            data: review,
            headers: {
              Authorization: `Bearer ${token}`
            }
          });

        return del.data.message;
    }catch (err: any) {
        if (err.response) {
          console.error('Server error:', err.response.data);
      } else if (err.request) {
          console.error('No response received', err.request);
      } else {
          console.error('Error', err.message);
      }
  }
}