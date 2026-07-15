import { pool } from "../../db.js";

export const getAreas = async () => {
  try {
    const query = "SELECT id, nombre FROM area";
    const [rows] = await pool.query(query);
    return rows;
  } catch (error) {
    console.error("Error fetching areas:", error);
    throw error;
  }
};
