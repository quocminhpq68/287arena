const API_URL = "https://api.sheetbest.com/sheets/d496e333-3d83-47f2-88b4-6acbc5de9546";

let allData = [];
let debounceTimer; // ⭐ thêm biến debounce

async function loadData() {
  try {
    const res = await fetch(API_URL);
    allData = await res.json();
    render(allData);
  } catch (e) {
    document.getElementById("result").innerHTML =
      "<p>Lỗi tải dữ liệu</p>";
  }
}

/* ⭐ HÀM CHỐNG LAG */
function debounceSearch() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    searchData();
  }, 300); // 300ms là mượt nhất
}

function searchData() {
  const nameKey = document.getElementById("searchName").value
    .toLowerCase()
    .trim();

  const pointKey = document.getElementById("searchPoint").value.trim();

  const result = allData.filter(row => {
    const matchName =
      !nameKey ||
      row["HỌ TÊN"]?.toLowerCase().includes(nameKey);

    const matchPoint =
      !pointKey ||
      String(row["ĐIỂM CHÍNH THỨC"]).trim() === pointKey;

    return matchName && matchPoint;
  });

  render(result);
}

function render(data) {
  const container = document.getElementById("result");

  if (!data.length) {
    container.innerHTML =
      "<p>Không tìm thấy vận động viên phù hợp</p>";
    return;
  }

  container.innerHTML = data
    .map(row => `
      <div class="card">
        <h3>${row["HỌ TÊN"] || ""}</h3>
        <p>Giới tính: ${row["nam/nữ"] || ""}</p>
        <p>Điểm chính thức: <b>${row["ĐIỂM CHÍNH THỨC"] || ""}</b></p>
        <p>Câu lạc bộ: ${row["CLB"] || "Chưa cập nhật"}</p>
      </div>
    `)
    .join("");
}

loadData();
// ĐẾM LƯỢT TRUY CẬP (theo trình duyệt)
let visits = localStorage.getItem("visitCount");

if (!visits) {
  visits = 1;
} else {
  visits = Number(visits) + 1;
}

localStorage.setItem("visitCount", visits);

// Hiển thị dạng 000123
const visitNumber = document.getElementById("visitNumber");
if (visitNumber) {
  visitNumber.textContent = visits.toString().padStart(6, "0");
}
