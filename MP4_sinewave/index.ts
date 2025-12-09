import * as d3 from 'd3'; 

const NUM_CYCLES = 3; 
const SAMPLES = 300; 
const AMPLITUDE = 50; 
const NOISE_LEVEL = 8;
const WIDTH = 800;
const HEIGHT = 400;
const MARGIN = { top: 20, right: 30, bottom: 30, left: 60 };

// อินเทอร์เฟซสำหรับจุดข้อมูล
interface DataPoint {
    x: number;
    ySine: number; 
    yNoise: number; 
}

const normalNoise = d3.randomNormal(0, NOISE_LEVEL); 

function generateSineWaveWithNoise(): DataPoint[] {
    const data: DataPoint[] = [];
    const max_x = NUM_CYCLES * 2 * Math.PI; // 3 cycles * 2π

    for (let i = 0; i < SAMPLES; i++) {
        const x = (i / SAMPLES) * max_x;
        const ySine = AMPLITUDE * Math.sin(x);
        
        // เพิ่ม noise:
        const noise = normalNoise(); 
        const yNoise = ySine + noise;

        data.push({ x, ySine, yNoise });
    }
    return data;
}

function plotSineWave(data: DataPoint[]): void {
    const svgWidth = WIDTH + MARGIN.left + MARGIN.right;
    const svgHeight = HEIGHT + MARGIN.top + MARGIN.bottom;

    const svg = d3.select("#chart")
        .append("svg")
        .attr("width", svgWidth)
        .attr("height", svgHeight)
        .append("g")
        .attr("transform", `translate(${MARGIN.left},${MARGIN.top})`);
    
    const xScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.x)!]) 
        .range([0, WIDTH]);

    const yScale = d3.scaleLinear()
        .domain([-(AMPLITUDE + NOISE_LEVEL * 2), (AMPLITUDE + NOISE_LEVEL * 2)])
        .range([HEIGHT, 0]); 

    svg.append("g")
        .attr("transform", `translate(0,${HEIGHT})`)
        .call(d3.axisBottom(xScale).tickFormat(d3.format(".1f")));

    svg.append("g")
        .call(d3.axisLeft(yScale));

    const sineLine = d3.line<DataPoint>()
        .x(d => xScale(d.x))
        .y(d => yScale(d.ySine));

    svg.append("path")
        .datum(data)
        .attr("class", "line sine-line")
        .attr("d", sineLine)
        .style("stroke", "steelblue")
        .append("title")
        .text("Original Sine Wave");

    const noiseLine = d3.line<DataPoint>()
        .x(d => xScale(d.x))
        .y(d => yScale(d.yNoise));

    svg.append("path")
        .datum(data)
        .attr("class", "line noise-line")
        .attr("d", noiseLine)
        .style("stroke", "red")
        .style("opacity", 0.7) // ให้สีจางลงเล็กน้อย
        .append("title")
        .text("Sine Wave with Noise (Simulation)");

    svg.append("circle").attr("cx", WIDTH - 120).attr("cy", 20).attr("r", 6).style("fill", "steelblue");
    svg.append("text").attr("x", WIDTH - 110).attr("y", 20).text("Original Sine").style("font-size", "15px").attr("alignment-baseline","middle");
    
    svg.append("circle").attr("cx", WIDTH - 120).attr("cy", 40).attr("r", 6).style("fill", "red").style("opacity", 0.7);
    svg.append("text").attr("x", WIDTH - 110).attr("y", 40).text("Sine + Noise").style("font-size", "15px").attr("alignment-baseline","middle");

    svg.append("text")
        .attr("transform", 
              `translate(${WIDTH / 2}, ${HEIGHT + MARGIN.top + 10})`)
        .style("text-anchor", "middle")
        .style("font-size", "14px")
        .text("Samples index");

    svg.append("text")
        .attr("transform", "rotate(-90)")
        .attr("y", 0 - MARGIN.left)
        .attr("x", 0 - (HEIGHT / 2)) 
        .attr("dy", "1em")
        .style("text-anchor", "middle")
        .style("font-size", "14px")
        .text("Amplitude (Units)");
}

// รันฟังก์ชันหลัก
const sineData = generateSineWaveWithNoise();
plotSineWave(sineData);