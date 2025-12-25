"use strict"

document.addEventListener("DOMContentLoaded", (event) =>{
const searchInput = document.getElementById("search-input");
const addBtn = document.getElementById("btn");
const bodyTable = document.querySelector(".body-table");
const table = document.getElementById("table");
let index = -1;

const formContainer = document.getElementById("form-container");
    let currentId = 0;
    let tableData = [];

    formContainer.addEventListener("submit", (e)=>{
        currentId++;
        e.preventDefault();
        const name = document.getElementById("name").value;
        const category = document.getElementById("category").value;
        const year = document.getElementById("year").value;

        console.log(name);
        console.log(year);
        console.log(category);

        if(name !== "" && category !== "" && year !== "" && currentId !== 0){
            let dictData = {
            id:currentId,
            name,
            category,
            year
            }
            tableData.push(dictData);
            displayData(tableData);
            formContainer.reset();
        }

        const itemNames = tableData.map((data) => data.name);
        localStorage.setItem("names", JSON.stringify(itemNames));
        const idItems = tableData.map((data) => data.id);
        localStorage.setItem("ids", JSON.stringify(idItems));
        const categoryItems = tableData.map((data) => data.category);
        localStorage.setItem("categories", JSON.stringify(categoryItems));
        const yearItem = tableData.map((data) => data.year);
        localStorage.setItem("years", JSON.stringify(yearItem));
    });


    function displayData(allData){
        bodyTable.innerHTML = "";
        allData.forEach((data) =>{
            const tr = document.createElement("tr");
            tr.classList.add("tr");
            tr.innerHTML = `
            <td>${data.id}</td>
            <td>${data.name}</td>
            <td>${data.category}</td>
            <td>${data.year}</td>
            <td>
            <button class="${data.id}">Delete</button>
            </td>
            <td>
            <button class="${data.id}">Edit</button>
            </td>
            `;
            bodyTable.appendChild(tr);
        });
    }

    function loadData(){
        const allNames = JSON.parse(localStorage.getItem("names"));
        const allCategories = JSON.parse(localStorage.getItem("categories"));
        const years = JSON.parse(localStorage.getItem("years"));
        const ids = JSON.parse(localStorage.getItem("ids"));

    const lenthItems = Math.max(ids.length, allNames.length,
        allCategories.length, years.length);
    
        for(let i = 0; i < lenthItems; i++){
                tableData.push({
                    id: ids[i],
                    name: allNames[i],
                    category: allCategories[i],
                    year:years[i]
                });
                currentId++;
            }
            displayData(tableData);
    }

    loadData();

    const rows = document.querySelectorAll(".body-table tr")
        searchInput.addEventListener("input", (e)=>{
            const searchValue = searchInput.value.toLowerCase();
            rows.forEach((row) =>{
                const cells = [...row.querySelectorAll("td")].slice(1,4);
            
                const mathFound = cells.some((cell) =>{
                    return cell.textContent.toLowerCase().startsWith(searchValue);
                });
                row.style.display = mathFound || searchInput === "" ? "":"none"
            });
            
        });
});

// function filterData(){
        

// filterData();
