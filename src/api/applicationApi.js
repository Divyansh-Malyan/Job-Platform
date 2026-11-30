import { invalidateListings } from "./queries";
import axios from "axios";
import { API_URL } from "./config";

// Apply for a job
export const applyJob = async (
  job_id,
  student_id
) => {

  const response = await axios.post(
    `${API_URL}/applications`,
    {
      job_id,
      student_id,
    }
  );

  invalidateListings("applicants", "recruiterJobs", "dashboard", "notifications", "unread");
  return response.data;
};

// Check if user already applied
export const checkApplied = async (
  job_id,
  student_id
) => {

  const response = await axios.get(
    `${API_URL}/applications/check/${job_id}/${student_id}`
  );

  return response.data;
};

export const updateApplicationStatus = async (
  applicationId,
  status
) => {

  const response = await axios.patch(
    `${API_URL}/applications/${applicationId}/status`,
    { status }
  );

  invalidateListings("applicants", "recruiterJobs", "dashboard", "notifications", "unread");
  return response.data;

};