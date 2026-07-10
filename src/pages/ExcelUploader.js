import React from "react";
import * as XLSX from "xlsx";
import supabase from "../supabaseClient";
import { saveAs } from "file-saver";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_KEY;

const readExcelFile = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: "array" });

      // Get first sheet
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: null });
      //   alert(jsonData);

      resolve(jsonData);
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};

const ExcelUploader = () => {
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      // 1. Read Excel
      const rows = await readExcelFile(file);

      if (rows.length === 0) {
        alert("Excel file is empty!");
        return;
      }

      // 2. Clear the table first
      const { error: deleteError } = await supabase
        .from("abnormals_new_template")
        .delete()
        .neq("id", 0); // delete all rows & table must have id column that is "Auto Increament"

      if (deleteError) throw deleteError;

      // 3. Insert new rows
      const { error: insertError } = await supabase
        .from("abnormals_new_template")
        .insert(rows);

      if (insertError) throw insertError;

      alert("Upload successfull to Supabase Table!");
    } catch (err) {
      console.error(err);
      alert("Upload failed!");
    }
  };

  async function exportToExcel() {
    // Step 1: Get total row count
    const { count } = await supabase
      .from("abnormals")
      .select("*", { count: "exact", head: true });

    console.log("Total rows:", count);

    // Step 2: Fetch all rows using range
    const { data, error } = await supabase
      .from("abnormals")
      .select("*", { count: "exact" }) // must include count!
      .range(0, count - 1); // fetch everything

    if (error) console.error(error);
    else console.log("Exporting rows:", data.length);

    // 2. Convert JSON to worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);

    // 3. Create workbook and append sheet
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    // 4. Export to Excel file
    const excelBuffer = XLSX.write(workbook, {
      type: "array",
      bookType: "xlsx",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "supabase_table.xlsx");
  }

  const exportToExcel_nocache_fetch = async () => {
    // const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
    // const supabaseKey = process.env.REACT_APP_SUPABASE_KEY;
    try {
      // 🚀 Fetch directly from REST API with no-cache
      //   const res = await fetch(`${SUPABASE_URL}/rest/v1/your_table?select=*`, {
      const res = await fetch(
        `${supabaseUrl}/rest/v1/abnormals?select=*`,
        // `${supabaseUrl}/rest/v1/abnormals?select=*&t=${Date.now()}`, // cache-buster
        {
          method: "GET",
          cache: "no-store", // 🚫 prevents using cache
          //   cache: "no-cache",
          headers: {
            //   apikey: SUPABASE_ANON_KEY,
            //   Authorization: `Bearer ${SUPABASE_ANON_KEY}`,

            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            "Content-Type": "application/json",
            //   "Cache-Control": "no-cache", // Force fresh data

            "Cache-Control": "no-cache, no-store, must-revalidate",
            Pragma: "no-cache",
            Expires: "0",
          },
        }
      );

      if (!res.ok) {
        throw new Error("Error fetching data: " + res.statusText);
      }

      const data = await res.json();

      // Convert JSON to worksheet
      const worksheet = XLSX.utils.json_to_sheet(data);

      // Create workbook and add sheet
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

      // Export workbook to Excel
      const excelBuffer = XLSX.write(workbook, {
        type: "array",
        bookType: "xlsx",
      });

      const blob = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(blob, "supabase_table_nocache.xlsx");
    } catch (error) {
      console.error(error);
    }
  };

  const exportToExcel_supabasefunction = async () => {
    // write qqq as follows in SQL Editor in Supabase :-
    // create or replace function qqq()
    //     returns setof "abnormals"
    //     language sql
    //     stable
    //     as $$
    //         SELECT * FROM "abnormals";
    //     $$;
    // Then press run to create the function in database and use it in react using rpc

    try {
      // 🚀 Call RPC instead of .select()
      const { data, error } = await supabase.rpc("getabnormals");

      if (error) {
        console.error("Error fetching data:", error);
        return;
      }

      // Convert JSON to worksheet
      const worksheet = XLSX.utils.json_to_sheet(data);

      // Create workbook and add sheet
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

      // Export workbook to Excel
      const excelBuffer = XLSX.write(workbook, {
        type: "array",
        bookType: "xlsx",
      });

      const blob = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });
      saveAs(blob, "supabase_table_ByFunction.xlsx");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className="m-3 p-1">
        <h6>Upload Excel sheet to Supabase Table</h6>
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileChange}
          className="form-control form-control-sm w-25"
        />
        {/* <button onClick={exportToExcel_nocache_fetch}> */}
      </div>
      {/* <div className="m-3 p-1 d-flex align-items-baseline"> */}
      <div className="m-3 p-1">
        <h6>Export Supabase Table to an Excel Sheet : </h6>
        <div className="p-1">
          <button onClick={exportToExcel} className="btn btn-primary btn-sm">
            Export Table to Excel
          </button>
        </div>
        <div className="p-1">
          <button
            onClick={exportToExcel_supabasefunction}
            className="btn btn-success btn-sm"
          >
            Export Table to Excel using Supabase Function
          </button>
        </div>
      </div>
    </>
  );
};

export default ExcelUploader;
