import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

const majorSkills = ["React", "Angular", "Java", "Python", "Node.js", "Vue", "C#", "Go", "PHP", "Flutter"];

const EmployeeCharts = () => {
  const [data, setData] = useState([]);
  const skillsRef = useRef();
  const experienceRef = useRef();

  useEffect(() => {
    fetch("/employees.json")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (data.length === 0) return;

    const skillCounts = {};
    data.forEach((emp) => {
      emp.skills.forEach((skill) => {
        if (majorSkills.includes(skill)) {
          skillCounts[skill] = (skillCounts[skill] || 0) + 1;
        }
      });
    });

    const skillsData = Object.entries(skillCounts).map(([skill, count]) => ({
      skill,
      count,
    }));

    const width = 400,
      height = 400,
      radius = Math.min(width, height) / 2;

    const svg = d3.select(skillsRef.current);
    svg.selectAll("*").remove();

    const chart = svg
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2}, ${height / 2})`);

    const pie = d3
      .pie()
      .value((d) => d.count)
      .sort(null);

    const arc = d3
      .arc()
      .innerRadius(radius * 0.3)
      .outerRadius(radius - 10);

    const color = d3.scaleOrdinal(d3.schemeTableau10);

    chart
      .selectAll("path")
      .data(pie(skillsData))
      .enter()
      .append("path")
      .attr("d", arc)
      .attr("fill", (d) => color(d.data.skill))
      .attr("stroke", "#fff")
      .style("stroke-width", "2px");

    chart
      .selectAll("text")
      .data(pie(skillsData))
      .enter()
      .append("text")
      .text((d) => `${d.data.skill} (${d.data.count})`)
      .attr("transform", (d) => `translate(${arc.centroid(d)})`)
      .style("text-anchor", "middle")
      .style("font-size", "12px");
  }, [data]);

  useEffect(() => {
    if (data.length === 0) return;

    const ranges = { "0-3": 0, "4-6": 0, "7-10": 0, "10+": 0 };
    data.forEach((emp) => {
      const exp = emp.experience;
      if (exp <= 3) ranges["0-3"]++;
      else if (exp <= 6) ranges["4-6"]++;
      else if (exp <= 10) ranges["7-10"]++;
      else ranges["10+"]++;
    });

    const experienceData = Object.entries(ranges).map(([range, count]) => ({
      range,
      count,
    }));

    const margin = { top: 20, right: 20, bottom: 50, left: 50 };
    const width = 400 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const svg = d3.select(experienceRef.current);
    svg.selectAll("*").remove();

    const chart = svg
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleBand()
      .domain(experienceData.map((d) => d.range))
      .range([0, width])
      .padding(0.3);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(experienceData, (d) => d.count)])
      .range([height, 0]);

    chart.append("g").attr("transform", `translate(0, ${height})`).call(d3.axisBottom(x));
    chart.append("g").call(d3.axisLeft(y));

    chart
    .append("text")
    .attr("x", width / 2)
    .attr("y", height + 45)
    .attr("text-anchor", "middle")
    .style("font-size", "14px")
    .style("font-weight", "600")
    .text("Years of Experience");

    chart
    .append("text")
    .attr("x", -height / 2)
    .attr("y", -50)
    .attr("transform", "rotate(-90)")
    .attr("text-anchor", "middle")
    .style("font-size", "14px")
    .style("font-weight", "600")
    .text("Number of Employees");


    chart
      .selectAll(".bar")
      .data(experienceData)
      .enter()
      .append("rect")
      .attr("x", (d) => x(d.range))
      .attr("y", (d) => y(d.count))
      .attr("width", x.bandwidth())
      .attr("height", (d) => height - y(d.count))
      .attr("fill", "#1e3a8a");

    chart
      .selectAll(".label")
      .data(experienceData)
      .enter()
      .append("text")
      .text((d) => d.count)
      .attr("x", (d) => x(d.range) + x.bandwidth() / 2)
      .attr("y", (d) => y(d.count) - 5)
      .attr("text-anchor", "middle")
      .style("font-size", "12px");
  }, [data]);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 40, width: '100%' }}>
      <div style={{ flex: '1 1 40%'}}>
        <h3>Major Skills Distribution</h3>
        <svg ref={skillsRef}></svg>
      </div>
      <div style={{ flex: '1 1 40%'}}>
        <h3>Experience Distribution</h3>
        <svg ref={experienceRef}></svg>
      </div>
    </div>
  );
};

export default EmployeeCharts;