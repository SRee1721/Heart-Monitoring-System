// import React, { useEffect, useState } from "react";
// import ReactEcharts from "echarts-for-react";

// const ECGPlot = () => {
//   const [ecgData, setEcgData] = useState([]);
//   const [page, setPage] = useState(1);

//   const fetchData = async () => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/get_ecg_data?page=${page}&page_size=500`
//       );
//       const json = await res.json();
//       setEcgData(json.data || []);
//     } catch (err) {
//       console.error("Error fetching ECG data:", err);
//     }
//   };

//   useEffect(() => {
//     fetchData(); // Fetch on load

//     const interval = setInterval(() => {
//       fetchData(); // Refresh every 25s
//     }, 25000);

//     return () => clearInterval(interval); // Cleanup
//   }, [page]);

//   const getOption = () => ({
//     title: {
//       text: "ECG Signal Plot",
//       left: "center",
//     },
//     tooltip: {
//       trigger: "axis",
//     },
//     xAxis: {
//       type: "category",
//       data: ecgData.map((_, i) => i),
//       name: "Sample Index",
//     },
//     yAxis: {
//       type: "value",
//       name: "Normalized Voltage",
//     },
//     series: [
//       {
//         data: ecgData,
//         type: "line",
//         smooth: true,
//         lineStyle: { color: "#3A7BD5" },
//       },
//     ],
//   });

//   return (
//     <div
//       style={{
//         height: "50%",
//         width: "100%",
//         maxWidth: "1000px",
//         margin: "auto",
//       }}
//     >
//       <ReactEcharts
//         option={getOption()}
//         style={{ height: "250px", width: "100%" }}
//       />
//       <div style={{ textAlign: "center", marginTop: 20 }}>
//         <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>
//           Previous
//         </button>
//         <span style={{ margin: "0 10px" }}>Page {page}</span>
//         <button onClick={() => setPage((p) => p + 1)}>Next</button>
//       </div>
//     </div>
//   );
// };

// export default ECGPlot;
// import React, { useEffect, useState } from "react";
// import ReactEcharts from "echarts-for-react";

// const ECGPlot = () => {
//   const [ecgData, setEcgData] = useState([]);
//   const [page, setPage] = useState(1);

//   const fetchData = async () => {
//     try {
//       const res = await fetch(
//         `http://localhost:5000/get_ecg_data?page=${page}&page_size=500`
//       );
//       const json = await res.json();
//       setEcgData(json.data || []);
//     } catch (err) {
//       console.error("Error fetching ECG data:", err);
//     }
//   };

//   useEffect(() => {
//     fetchData();

//     const interval = setInterval(() => {
//       fetchData();
//     }, 25000);

//     return () => clearInterval(interval);
//   }, [page]);
//   const xSpacing = 7; // Increase to spread more
//   const xValues = ecgData.map((_, i) => i * xSpacing);
//   // Preprocess data for plotting
//   const displayedData = {
//     times: ecgData.map((_, i) => i), // x-axis: sample index
//     data_corrected: ecgData, // y-axis: voltage
//   };

//   const getEChartOption = () => ({
//     title: {
//       text: "ECG Signal",
//       left: "center",
//     },
//     tooltip: {
//       trigger: "axis",
//       axisPointer: { type: "cross" },
//     },
//     xAxis: {
//       type: "category",
//       data: displayedData.times,
//       name: "Sample Index",
//       axisLine: { onZero: false },
//     },
//     yAxis: {
//       type: "value",
//       name: "Normalized Voltage",
//     },
//     series: [
//       {
//         name: "ECG",
//         type: "line",
//         showSymbol: false,
//         data: xValues.map((x, i) => [x, ecgData[i]]),
//         lineStyle: {
//           color: "#2c3e50",
//           width: 2,
//         },
//       },
//     ],
//     grid: {
//       left: "8%",
//       right: "8%",
//       bottom: "15%",
//     },
//     dataZoom: [
//       {
//         type: "inside",
//         zoomOnMouseWheel: true,
//         moveOnMouseWheel: true,
//         moveOnMouseMove: true,
//         throttle: 50,
//       },
//     ],
//     toolbox: {
//       feature: {
//         dataZoom: { yAxisIndex: "none" },
//         restore: {},
//       },
//     },
//   });

//   return (
//     <div style={{ width: "90%", margin: "0 auto" }}>
//       <ReactEcharts
//         option={getEChartOption()}
//         style={{ height: "300px", width: "100%" }}
//       />
//       <div style={{ textAlign: "center", marginTop: 20 }}>
//         <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>
//           Previous
//         </button>
//         <span style={{ margin: "0 10px" }}>Page {page}</span>
//         <button onClick={() => setPage((p) => p + 1)}>Next</button>
//       </div>
//     </div>
//   );
// };

// export default ECGPlot;
const getEChartOption = () => ({
    title: {
      text: "ECG Signal",
      left: "center",
    },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "cross" },
    },
    xAxis: {
      type: "category",
      data: xValues,
      name: "Sample Index",
      boundaryGap: false,
    },
    yAxis: {
      type: "value",
      name: "Normalized Voltage",
      min: 0,
      max: 1.5,
      axisLabel: {
        formatter: "{value} mV",
      },
    },
    series: [
      {
        name: "ECG",
        type: "line",
        showSymbol: false,
        // sampling: "lttb", // keeps peaks visible
        data: xValues.map((x, i) => [x, ecgData[i]]),
        lineStyle: {
          color: "#2c3e50",
          width: 2,
        },
      },
    ],
    grid: {
      left: "8%",
      right: "8%",
      bottom: "15%",
    },
    dataZoom: [
      {
        type: "inside",
        zoomOnMouseWheel: true,
        moveOnMouseWheel: true,
        moveOnMouseMove: true,
        throttle: 50,
      },
      {
        type: "slider", // <== Adds manual zooming slider
        start: 0,
        end: 100,
      },
    ],
    toolbox: {
      feature: {
        dataZoom: { yAxisIndex: "none" },
        restore: {},
        saveAsImage: {},
      },
    },
  });