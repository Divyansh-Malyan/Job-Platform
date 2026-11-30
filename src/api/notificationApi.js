import { invalidateListings } from "./queries";
import axios from "axios";
import { API_URL } from "./config";

export const markAllRead =
  async (userId) => {

    const response =
      await axios.put(
        `${API_URL}/notifications/read-all/${userId}`
      );

    invalidateListings("notifications", "unread");
    return response.data;
  };
