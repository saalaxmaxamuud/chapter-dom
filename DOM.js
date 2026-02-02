// =========================
// ✅ SECTION A — SELECTING ELEMENTS (1–10)
// =========================

// 1
document.getElementById("mainTitle").textContent = "Welcome to the DOM Laboratory";

// 2
const infoElements = document.getElementsByClassName("info");
for (let el of infoElements) el.style.color = "red";

// 3
const section1Paragraphs = document.getElementById("section1").getElementsByTagName("p");
for (let p of section1Paragraphs) p.style.backgroundColor = "lightblue";

// 4
document.querySelector("#section1 p").style.fontWeight = "bold";

// 5
document.querySelectorAll("#myList li").forEach(li => li.style.border = "1px solid black");

// 6
document.querySelector("#myLink").textContent = "Visit Google";

// 7
document.querySelector(".card#section4").style.backgroundColor = "orange";

// 8
document.querySelectorAll(".info")[1].style.fontSize = "20px";

// 9
Array.from(document.getElementsByTagName("div")).forEach(div => div.classList.add("highlight"));

// 10
document.querySelector("#output h2").textContent = "DOM Output Area";


// =========================
// ✅ SECTION B — CHANGING CONTENT, ATTRIBUTES & STYLES (11–17)
// =========================

// 11
document.getElementById("p1").textContent = "This text was updated using textContent()";

// 12
document.getElementById("section2").innerHTML = '<a href="#">New Dynamic Link</a>';

// 13
console.log(document.getElementById("myLink").getAttribute("href"));

// 14
document.getElementById("myLink").setAttribute("href", "https://example.com");

// 15
document.getElementById("section1").style.backgroundColor = "green";
document.getElementById("section3").style.color = "blue";

// 16
document.getElementById("section1").classList.add("highlight");

// 17
document.getElementById("section1").classList.remove("highlight");


// =========================
// ✅ SECTION C — CREATING & INSERTING ELEMENTS (18–25)
// =========================

// 18
const newP = document.createElement("p");
newP.textContent = "New Paragraph Created!";
document.getElementById("output").appendChild(newP);

// 19
const newLi = document.createElement("li");
newLi.textContent = "Item D";
document.getElementById("myList").appendChild(newLi);

// 20
const newDiv = document.createElement("div");
newDiv.className = "card";
newDiv.textContent = "Dynamically Added Box";
document.body.appendChild(newDiv);

// 21
const liX = document.createElement("li");
liX.textContent = "Item X";
const list = document.getElementById("myList");
const itemB = list.querySelector("li:nth-child(2)");
list.insertBefore(liX, itemB);

// 22
const firstP = document.createElement("p");
firstP.textContent = "Inserted Paragraph Before First";
const section1 = document.getElementById("section1");
section1.insertBefore(firstP, section1.querySelector("p"));

// 23
const btn = document.createElement("button");
btn.textContent = "Alert";
btn.addEventListener("click", () => alert("Hello!"));
document.getElementById("section4")?.appendChild(btn);

// 24
const output = document.getElementById("output");
output.innerHTML += "<h2>Extra Output</h2>";

// 25
const p1Clone = document.getElementById("p1")?.cloneNode(true);
document.getElementById("section3")?.appendChild(p1Clone);


// =========================
// ✅ SECTION D — REMOVING & REPLACING ELEMENTS (26–34)
// =========================

// 26
document.querySelector("#myList li:first-child")?.remove();

// 27
document.getElementById("section4")?.remove();

// 28
document.getElementById("myList")?.lastElementChild?.remove();

// 29
document.getElementById("btnMsg")?.remove();

// 30
const itemB2 = document.querySel
