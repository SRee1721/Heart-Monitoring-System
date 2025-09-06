// export default ECGPlot;
import React, { useEffect, useState } from "react";
import ReactEcharts from "echarts-for-react";
import axios from "axios";
const ECGPlot = () => {
  const [ecgData, setEcgData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(10); // default estimate

  const pageSize = 5000;
  const xSpacing = 7;

  // const fetchData = async () => {
  //   try {
  //     const res = await fetch(
  //       `http://localhost:5000/get_ecg_data?page=${page}`
  //     );
  //     const json = await res.json();
  //     setEcgData(json.data || []);
  //     setTotalPages(json.total_pages);
  //     // Dynamically set total pages if backend doesn’t send it
  //     // if (json.total_samples) {
  //     //   const total = Math.ceil(json.total_samples / pageSize);
  //     //   setTotalPages(total);
  //     // } else if ((json.data || []).length < pageSize && page > 1) {
  //     //   setTotalPages(page); // prevent slider from going past end
  //     // }
  //   } catch (err) {
  //     console.error("Error fetching ECG data:", err);
  //   }
  // };

  // useEffect(() => {
  //   fetchData();
  //   // const interval = setInterval(fetchData, 25000); // refresh every 25s
  //   // return () => clearInterval(interval);
  // }, [page]);
  useEffect(()=>{
    axios
    .get(`http://localhost:5000/get_ecg_data?page=${page}`)
    .then((response)=>{
      console.log("DATA RESPONSE :",response.data);
      setEcgData(response.data.data);
      setTotalPages(response.data.total_pages);
    })
    .catch((error)=>{

    console.error("ERROR FETCHING FROM BACKEND ",error)
    })
  },[page])

  const xValues = ecgData.map((_, i) => i * xSpacing);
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
    },
    yAxis: {
      type: "value",
      name: "Normalized Voltage",
    },
    series: [
      {
        name: "ECG",
        type: "line",
        showSymbol: false,
        data: xValues.map((x, i) => [x, ecgData[i]]),
        lineStyle: {
          color: "#2c3e50",
          width: 2,
        },
        smooth: true,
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
    ],
    toolbox: {
      feature: {
        dataZoom: { yAxisIndex: "none" },
        restore: {},
      },
    },
  });

  return (
    <div style={{ width: "90%", margin: "0 auto" }}>
      <ReactEcharts
        option={getEChartOption()}
        style={{ height: "400px", width: "100%" }}
      />
      <div style={{ textAlign: "center", marginTop: 20 }}>
        {/* <button onClick={() => setPage((p) => Math.max(p - 1, 1))}>
          Previous
        </button> */}
        <span style={{ margin: "0 10px" }}>Page {page}</span>
        {/* <button onClick={() => setPage((p) => p + 1)}>Next</button>
        <br /> */}
        <input
          type="range"
          min={1}
          max={totalPages}
          value={page}
          onChange={(e) => setPage(Number(e.target.value))}
          style={{ width: "80%", marginTop: 20 }}
        />
      </div>
    </div>
  );
};

export default ECGPlot;
