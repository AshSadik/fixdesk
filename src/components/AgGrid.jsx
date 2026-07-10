import React, { useEffect, useState, useRef } from "react";
import { AgGridReact } from "ag-grid-react";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

// import "ag-grid-community/dist/styles/ag-grid.css";
// import "ag-grid-community/dist/styles/ag-theme-alpine.css";

// import { createClient } from "@supabase/supabase-js";
import supabase from "../supabaseClient";

// const supabase = createClient(
//   "https://YOUR_PROJECT.supabase.co",
//   "YOUR_PUBLIC_ANON_KEY"
// );

export default function SupabaseAgGrid() {
  // const [rowData, setRowData] = useState([]);
  // // const gridRef = useRef();

  // const [columnDefs] = useState([
  //   { headerName: "ID", field: "id", sortable: true, filter: true, width: 90 },
  //   { headerName: "Name", field: "Name", editable: true },
  //   // { headerName: "FccExch", field: "FccExch", editable: true },
  //   // { headerName: "MSAN", field: "MSAN", editable: true },
  //   { headerName: "SerialNo", field: "SerialNo", editable: true },
  //   { headerName: "availability", field: "availability", editable: true },
  //   {
  //     headerName: "Actions",
  //     cellRenderer: (params) => (
  //       <button
  //         className="bg-red-500 text-white px-2 py-1 rounded"
  //         onClick={() => handleDelete(params.data.id)}
  //       >
  //         Delete
  //       </button>
  //     ),
  //   },
  // ]);

  // // ✅ Fetch data from Supabase
  // const fetchData = async () => {
  //   const { data, error } = await supabase
  //     .from("abnormals_Latest_26-9-2025")
  //     .select("id, Name, SerialNo, availability");

  //   // .select("*");
  //   if (!error) {
  //     setRowData(data);
  //     console.log(data);
  //   }
  // };

  // useEffect(() => {
  //   fetchData();
  // }, []);

  // // ✅ Delete a record
  // const handleDelete = async (id) => {
  //   await supabase.from("abnormals_Latest_26-9-2025").delete().eq("id", id);
  //   fetchData();
  // };

  // // ✅ Update record when a cell is edited
  // const onCellEditRequest = async (event) => {
  //   const { id } = event.data;
  //   const field = event.colDef.field;
  //   const newValue = event.newValue;

  //   const { error } = await supabase
  //     .from("abnormals_Latest_26-9-2025")
  //     .update({ [field]: newValue })
  //     .eq("id", id);

  //   if (error) console.error(error);
  //   else fetchData();
  // };

  const [rowData] = useState([
    { id: 1, name: "Ash", email: "ash@example.com" },
    { id: 2, name: "Sara", email: "sara@example.com" },
  ]);

  const [columnDefs] = useState([
    { headerName: "ID", field: "id" },
    { headerName: "Name", field: "name" },
    { headerName: "Email", field: "email" },
  ]);

  return (
    <div
      style={{ height: "500px", width: "100%" }}
      className="ag-theme-alpine p-4"
    >
      <h2 className="text-lg font-bold mb-2">Supabase + AG Grid</h2>
      <AgGridReact
        // ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        domLayout="autoHeight"
        // editType="fullRow"
        // animateRows={true}
        // onCellEditRequest={onCellEditRequest}
      />
    </div>
  );
}
