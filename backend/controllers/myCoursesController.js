import { supabase } from "../config/supabaseClient.js";

export const getMyCourses = async (req, res) => {
  const { userId } = req.params;

  const { data, error } = await supabase
    .from("enrollments")
    .select("courses(*)")
    .eq("user_id", userId)
    .eq("status", "pending");

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  const courses = data.map(row => row.courses);
  res.json(courses);
};
