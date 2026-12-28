const changemodeBtn = document.querySelector(".changemode");
changemodeBtn.addEventListener("click", () => {
  const body = document.body;
  const icon = changemodeBtn.children[0];
  const span = changemodeBtn.children[1];

  if (body.classList.contains("light")) {
    body.classList.replace("light", "dark");
    icon.classList.replace("fa-moon", "fa-sun");
    span.innerHTML = "Light Mode";
  } else {
    body.classList.replace("dark", "light");
    icon.classList.replace("fa-sun", "fa-moon");
    span.innerHTML = "Dark Mode";
  }
});

const toparrowBtn = document.querySelector(".toparrow");
toparrowBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const subfilterBtn = document.querySelector(".subfilter");
const filterlist = document.querySelector(".filterlist");

subfilterBtn.addEventListener("click", () => {
  filterlist.classList.toggle("hidden");
  subfilterBtn.children[1].classList.toggle("rotate");
});

let county;
let newCountry;
async function fetchCountryData() {
  const res = await fetch(
    "https://restapi-sot8.onrender.com/api.restcountry/v3/all",
  );
  if (res.ok) {
    document.querySelector("main").classList.remove("hidden");
    document.querySelector(".custom-loader").classList.add("hidden");
  }

  const data = await res.json();
  console.log(data.results);
  county = data.results;
  newCountry = data.results;
  displayCountry(data.results);
}

let page = 1;
let items = 16;
let totalPage;

function displayCountry(collection) {
  totalPage = Math.ceil(collection.length / items);

  let startIndex = (page - 1) * items;
  let endIndex = page * items;
  const newCollection = collection.slice(startIndex, endIndex);

  const container = document.querySelector(".container");
  container.innerHTML = "";
  newCollection.forEach((item) => {
    const article = document.createElement("article");
    article.classList.add("card");
    article.innerHTML = `<div><img src="${item.flags.png}" alt="loading..."></div>
            <h1>${item.name.common}</h1>
            <p>Population: <span>${item.population}</span></p>
            <p>Region: <span>${item.region}</span></p>
            <p>Capital: <span>${item.capital}</span></p>`;
    container.append(article);
  });
}

window.addEventListener("load", fetchCountryData);

const nextBtn = document.querySelector("#next");
const prevBtn = document.querySelector("#prev");

nextBtn.addEventListener("click", () => {
  if (page < totalPage) {
    page++;
    prevBtn.disabled = false;
    console.log(page);
    displayCountry(newCountry);
  }
  if (page == totalPage) {
    nextBtn.disabled = true;
  }
});

if (page == 1) {
  prevBtn.disabled = true;
}
prevBtn.addEventListener("click", () => {
  if (page > 1) {
    page--;
    nextBtn.disabled = false;
    displayCountry(newCountry);
  }
  if (page == 1) {
    prevBtn.disabled = true;
  }
});

const searchElm = document.querySelector(".inputdata");
searchElm.addEventListener("input", (e) => {
  console.log(e.target.value);
  newCountry = county.filter((item) =>
    item.name.common.toLowerCase().includes(e.target.value.toLowerCase()),
  );
  displayCountry(newCountry);
});

const allRegion = document.querySelectorAll(".region");
allRegion.forEach((li) => {
  li.addEventListener("click", (e) => {
    console.log(e.target.innerHTML.toLowerCase());
    page = 1;
    filterlist.classList.add("hidden");
    console.log(page);
    newCountry = county.filter((item) =>
      item.region.toLowerCase().includes(e.target.innerHTML.toLowerCase()),
    );
    displayCountry(newCountry);
  });
});

document.querySelector(".allcountry").addEventListener("click", () => {
  page = 1;
  filterlist.classList.add("hidden");
  newCountry = county;
  displayCountry(county);
  if (page < totalPage) {
    nextBtn.disabled = false;
  }
});
