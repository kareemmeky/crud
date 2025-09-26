// !!!!CRUD
let prodName=document.querySelector(".name")
let price=document.querySelector(".price")
let taxes=document.querySelector(".taxes")
let ads=document.querySelector(".ads")
let discount=document.querySelector(".discount")
let todal=document.querySelector(".todal")
let delete_ALL=document.querySelector(".delete_ALL")
let count=document.querySelector(".count")
let category=document.querySelector(".category")
let search=document.querySelector(".search")
let create=document.querySelector(".create")
let search_title=document.querySelector(".search_title")
let search_category=document.querySelector(".search_category")
let tbody=document.querySelector("#tbody")
let deleteNwe=document.querySelector(".delete")
let blac=document.querySelector(".blac")
let wet=document.querySelector(".wet")
let CRUD=document.querySelector(".CRUD")
let nam=document.querySelector(".nam")

wet.addEventListener("click",function (){
  document.body.style.backgroundColor="#d4d0d0ff"
  CRUD.style.backgroundColor="#d4d0d0ff"
  CRUD.style.color="#171717"
  blac.style.display="block"
  wet.style.display="none"
  nam.style.color="#171717"
})

blac.addEventListener("click",function (){
  document.body.style.backgroundColor="#171717"
  CRUD.style.backgroundColor="#171717"
  CRUD.style.color="#e9e9e9"
  nam.style.color="#e9e9e9"
  wet.style.display="block"
  blac.style.display="none"
})
// مصفوفة المنتجات
let products = JSON.parse(localStorage.getItem("products")) || [];
function inbots(){
  price.oninput = getTotal;
  taxes.oninput = getTotal;
  ads.oninput = getTotal;
  discount.oninput = getTotal;
  category.oninput = getTotal;
}
inbots()
function getTotal() {
  if (price.value !== "") {
    todal.innerHTML = (+price.value + +taxes.value + +ads.value) - +discount.value;
    todal.style.backgroundColor = "#94112c";
  } else {
    todal.innerHTML = "";
    todal.style.backgroundColor = "#333"; // لون عادي
  }
}
let x = 1;
// عرض المنتجات في الجدول من المصفوفة
function renderTable() {
  tbody.innerHTML = "";
  x = 1;
  products.forEach((p, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${x++}</td>
        <td>${p.name}</td>
        <td>${p.price}</td>
        <td>${p.taxes}</td>
        <td>${p.ads}</td>
        <td>${p.discount}</td>
        <td>${p.total}</td>
        <td>${p.category}</td>
        <td><button class="update" data-index="${i}">Update</button></td>
        <td><button class="delete" data-index="${i}">Delete</button></td>
      </tr>
    `;
  });
}
renderTable();

create.addEventListener("click", function () {
  let num = count.value || 1; // لو المستخدم ماكتبش count خليها 1
  for (let i = 0; i < num; i++) {
    if (price.value !== "") {
      let product = {
        name: prodName.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: todal.innerHTML,
        category: category.value
      };
      products.push(product);
    } else {
      alert("ادخل البيانات");
    }
  }
  localStorage.setItem("products", JSON.stringify(products));
  renderTable();
  clear();
});

function delete_ALLN() {
  delete_ALL.addEventListener("click", function () {
    let confirmDelete = confirm(" متاكد انك عايز تمسح الكل راجع نفسك الاول");
    if (confirmDelete) {
      products = [];
      localStorage.removeItem("products");
      renderTable();
      alert("مسحناهم كلهم");
    } else {
      alert("خلي بالك😊");
    }
  });
}
delete_ALLN();

function clear() {
  taxes.value = "";
  price.value = "";
  prodName.value = "";
  ads.value = "";
  discount.value = "";
  count.value = "";
  category.value = "";
  search_category.value = "";
  search.value = "";
  todal.innerHTML = "todal";
}
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("delete")) {
    let index = e.target.dataset.index;
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    renderTable();
  }
});
// !!!
// أبسط دالة بحث تعمل على الـ DOM (تخفي الصفوف اللي مش مطابقة)
function searchTable(value, type) {
  value = value.trim().toLowerCase();            // نزّل المسافات وحوّل كل حاجة لحروف صغيرة
  let rows = tbody.querySelectorAll("tr");      // خُد كل الصفوف في الجدول

  // لو المستخدم مسح الحقل، رجّع كل الصفوف (اظهرهم)
  if (value === "") {
    rows.forEach(row => row.style.display = "");
    return;
  }

  rows.forEach(row => {
    // هنا بنقرأ الخلايا حسب ترتيبك في renderTable: 
    // index 0 -> id, 1 -> name (title), 7 -> category
    let title = (row.cells[1]?.textContent || "").toLowerCase();
    let category = (row.cells[7]?.textContent || "").toLowerCase();
    // لو النوع title نبص في الـ title، لو category نبص في الـ category
    let match = (type === "title") ? title.includes(value) : category.includes(value);

    // لو لاقى تطابق نعرض الصف، لو مش لاقي نخفيه
    row.style.display = match ? "" : "none";
  });
}

search.addEventListener("input", function () {
  let q = this.value;
  if (search_title.checked) {
    searchTable(q, "title");
  } else if (search_category.checked) {
    searchTable(q, "category");
  } else {
    searchTable(q, "title");
  }
});

// !!!!!
let updateIndex = null;

document.addEventListener("click", function(e) {
  if (e.target.classList.contains("update")) {
    updateIndex = e.target.dataset.index; // ناخد index المنتج
    let product = products[updateIndex];
    prodName.value = product.name;
    price.value = product.price;
    taxes.value = product.taxes;
    ads.value = product.ads;
    discount.value = product.discount;
    category.value = product.category;
    todal.innerHTML = product.total;
    create.textContent = "Update";
  }
});

create.addEventListener("click", function () {
  if (create.textContent === "Update") {
    // عدل المنتج في المصفوفة
    products[updateIndex] = {
      name: prodName.value,
      price: price.value,
      taxes: taxes.value,
      ads: ads.value,
      discount: discount.value,
      total: todal.innerHTML,
      category: category.value
    };

    localStorage.setItem("products", JSON.stringify(products));

    renderTable();


    clear();
    create.textContent = "Create";
    updateIndex = null; 
  }
});
