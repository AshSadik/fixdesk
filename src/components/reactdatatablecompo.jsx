import React, { useEffect, useState } from "react";
import DataTable from "react-data-table-component";
import { createClient } from "@supabase/supabase-js";
import supabase from "../supabaseClient";

import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function SupabaseRDT() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [data, setData] = useState([]);
  const [pending, setPending] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setPending(true);

    // // Excellent :-
    // const { data, error } = await supabase
    //   // .from("abnormals_Latest_26-9-2025")
    //   .from("abnormals")
    //   .select("*")
    //   .gte("reviewtime", "2025-01-01 00:00:00")
    //   .lte("reviewtime", "2025-10-30 23:59:59");

    // ###############################################################
    // Works Perfectly with rpc function call

    // const start_time = new Date("2025-10-01 00:00:00");
    // const end_time = new Date("2025-10-30 23:59:59");

    // const { data, error } = await supabase.rpc("FilteredAbnormals4", {
    //   start_time: start_time.toISOString(),
    //   end_time: end_time.toISOString(),
    // });

    // Supabase Function /////////////////////////////////////////////

    // create or replace function "FilteredAbnormals4"(
    //   start_time timestamptz,
    //   end_time timestamptz
    // )
    // returns setof abnormals
    // language sql
    // as $$
    //   select *
    //   from abnormals
    //   where to_timestamp(reviewtime, 'YYYY-MM-DD HH24:MI:SS')
    //         between start_time and end_time;
    // $$;

    // ///////////////////////////////////////////////////////////////

    // const handleFilter = async () => {
    // if (!startDate || !endDate) {
    //   alert("Please select both start and end dates");
    //   return;
    // }

    // Add time part if needed
    const start_time = `${startDate} 00:00:00`;
    const end_time = `${endDate} 23:59:59`;

    const { data, error } = await supabase.rpc("FilteredAbnormals4", {
      start_time,
      end_time,
    });

    if (!error) setData(data);

    setPending(false);
  };

  const deleteRow = async (id) => {
    await supabase.from("abnormals_Latest_26-9-2025").delete().eq("id", id);
    fetchData();
  };

  const columns = [
    { name: "ID", selector: (row) => row.id, sortable: true, width: "70px" },
    {
      name: "Name",
      selector: (row) => row.Name,
      sortable: true,
      width: "280px",
    },
    { name: "MSAN", selector: (row) => row.MSAN, width: "120px" },
    { name: "SerialNo", selector: (row) => row.SerialNo },
    { name: "availability", selector: (row) => row.availability },
    { name: "reviewtime", selector: (row) => row.reviewtime },
    // {
    //   name: "Actions",
    //   cell: (row) => (
    //     <button
    //       onClick={() => deleteRow(row.id)}
    //       style={{ background: "red", color: "white" }}
    //       //   className="bg-red-500 text-white px-2 py-1 rounded"
    //     >
    //       Delete
    //     </button>
    //   ),
    // },
  ];

  const AbnormalsExportToExcel = async () => {
    // write qqq as follows in SQL Editor in Supabase :-
    // create or replace function qqq()
    //     returns setof "abnormals"
    //     language sql
    //     stable
    //     as $$
    //         SELECT * FROM "abnormals";
    //     $$;
    // Then press run to create the function in database and use it in react using rpc

    setPending(true);

    try {
      // 🚀 Call RPC instead of .select()
      // const { data, error } = await supabase.rpc("getabnormals");

      // if (error) {
      //   console.error("Error fetching data:", error);
      //   return;
      // }

      // Add time part if needed
      // const start_time = `${startDate} 00:00:00`;
      // const end_time = `${endDate} 23:59:59`;

      // const { data, error } = await supabase.rpc("FilteredAbnormals4", {
      //   start_time,
      //   end_time,
      // });

      // if (!error) setData(data);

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
      saveAs(blob, "ReviewedAbnormalsInPeriod.xlsx");
      setPending(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-1">
      <h6 className="text-lg font-bold mb-1">Filter Abnormals</h6>

      <div className="d-flex justify-content-center align-items-end">
        <div class="mb-1" style={{ width: "200px", margin: 1, padding: 1 }}>
          <label for="dateInput" class="form-label">
            Start Date :
          </label>
          <input
            type="date"
            class="form-control form-control-sm"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div class="mb-1" style={{ width: "200px", margin: 1, padding: 1 }}>
          <label for="dateInput" class="form-label">
            End Date :
          </label>
          <input
            type="date"
            class="form-control form-control-sm"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <div class="mb-1" style={{ width: "80px", margin: 1, padding: 1 }}>
          <button
            className="btn btn-success btn-sm"
            onClick={fetchData}
            // style={{ height: 35 }}
          >
            Run Filter
          </button>
        </div>

        <div class="mb-1" style={{ width: "130px", margin: 1, padding: 1 }}>
          <button
            className="btn btn-primary btn-sm"
            onClick={AbnormalsExportToExcel}
            // style={{ height: 35 }}
          >
            Export to Excel
          </button>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={data}
        progressPending={pending}
        pagination
        highlightOnHover
        striped
        dense
        paginationPerPage={10} // 👈 Default page size
        paginationRowsPerPageOptions={[5, 10, 20, 50]} // 👈 Options for user
      />
    </div>
  );
}
