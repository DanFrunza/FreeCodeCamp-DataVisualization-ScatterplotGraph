import {useRef, useEffect} from 'react';
import * as d3 from 'd3';
import './ScatterplotGraph.css';

const ScatterplotGraph = () => {

    const ref = useRef();

    useEffect(() => {
        const fetchData = async () => {
            //fetch data
            const data = await fetch("https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/cyclist-data.json");
            const dataset = await data.json();

            //parse time
            const parseTime = d => {
                const minutes = Math.floor(d.Seconds / 60);
                const seconds = d.Seconds % 60;
                return new Date(1970, 0, 1, 0, minutes, seconds);
            };

            //set dimensions and margins
            const w = 1000;
            const h = 500;
            const padding = 60;

            //remove any existing svg
            d3.select(ref.current).select("svg").remove();
            //create svg element
            const svg = d3.select(ref.current)
                .append("svg")
                .attr("width", w)
                .attr("height", h);

            //create scales
            const xScale = d3.scaleLinear()
                .domain([d3.min(dataset, d => d.Year), d3.max(dataset, d => d.Year)])
                .range([padding, w - padding]);
                
            const yScale = d3.scaleTime()
                .domain([d3.min(dataset, d => d.Seconds), d3.max(dataset, d=> d.Seconds)])
                .range([h - padding, padding]);

            //create axes
            const xAxis = d3.axisBottom(xScale).tickFormat(d3.format("d"));
            const yAxis = d3.axisLeft(yScale).tickFormat(d => {
                                const minutes = Math.floor(d / 60);
                                const seconds = d % 60;
                                return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
                            });

            //append axes
            svg.append("g")
                .attr("id", "x-axis")
                .attr("transform", `translate(0, ${h - padding})`)
                .call(xAxis);

            svg.append("g")
                .attr("id", "y-axis")
                .attr("transform", `translate(${padding}, 0)`)
                .call(yAxis);

            //create tooltip
            const tooltip = d3.select("#tooltip")

            //plot data points
            svg.selectAll("circle")
                .data(dataset)
                .enter()
                .append("circle")
                .attr("cx", d => xScale(d.Year))
                .attr("cy", d => yScale(d.Seconds))
                .attr("r", 5)
                .attr("class", "dot")
                .attr("fill", d => d.Doping ? "red" : "green")
                .attr("data-xvalue", d => d.Year)
                .attr("data-yvalue", d => parseTime(d))
                .on("mouseover", (event, d) => {
                        tooltip
                        .style("opacity", 1)
                        .html(`${d.Name}: ${d.Nationality}<br/>Year: ${d.Year}, Time: ${d.Time}${d.Doping ? `<br/><br/>${d.Doping}` : ''}`)
                        .attr("data-year", d.Year)
                        .style("left", (event.pageX + 10) + "px")
                        .style("top", (event.pageY - 40) + "px");
                })
                .on("mouseout", () => {
                    tooltip.transition()
                        .duration(500)
                        .style("opacity", 0);
                });
            //add legend
            const legend = svg.append("g")
                .attr("id", "legend")
                .style("fill", "white")
                .attr("transform", `translate(${w - padding - 150}, ${h / 2 - 50})`);
            legend.append("rect").attr("x", 0).attr("y", 0).attr("width", 15).attr("height", 15).attr("fill", "red");
            legend.append("text").attr("x", 20).attr("y", 12).text("With doping allegations");
            legend.append("rect").attr("x", 0).attr("y", 25).attr("width", 15).attr("height", 15).attr("fill", "green");
            legend.append("text").attr("x", 20).attr("y", 37).text("No doping allegations");
        };
        fetchData();
    }, []);

    return (
        <div id="container">
            <div id="title">Scatterplot Graph</div>
            <div ref={ref}></div>
            <div id="tooltip"></div>
        </div>
    );
};

export default ScatterplotGraph;