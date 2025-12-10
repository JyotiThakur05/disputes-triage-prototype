import express from "express";
import cors from "cors";
import XLSX from "xlsx";

const app = express();
app.use(cors());

// Load and map Excel data
app.get("/cases", (req, res) => {
  try {
    const workbook = XLSX.readFile("./data/disputes.xlsx");
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rawData = XLSX.utils.sheet_to_json(sheet);

    // Map messy column names to proper keys
    const data = rawData.map(item => ({
      id: item["__EMPTY_2"] || "N/A",
      channel: item["__EMPTY_3"] || "N/A",
      type: item["__EMPTY_6"] || "N/A",
      amount: Number(item["__EMPTY_4"]) || 0,
      days_open: Number(item["__EMPTY_5"]) || 0,
      stage: item["__EMPTY_8"] || item["__EMPTY_9"] || "N/A",
      customer_type: "Retail/Corporate" // optional, can leave blank
    }));

    res.json(data);
  } catch (err) {
    console.error("Error reading Excel:", err);
    res.status(500).json([]);
  }
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
