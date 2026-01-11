let cartCount = 0;

document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.onclick = () => {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;
    alert("Đã thêm sản phẩm vào giỏ hàng");
  };
});

function changeImage(el) {
  document.getElementById("mainImage").src = el.src;
}

function updateTotal() {
  let qty = document.querySelector(".qty").value;
  let price = document.querySelector(".price").innerText;
  let total = qty * price;
  document.querySelector(".total").innerText = total;
  document.getElementById("grandTotal").innerText = total.toLocaleString();
}

function validateForm() {
  let ok = true;

  if (!name.value) {
    nameErr.innerText = "Vui lòng nhập tên";
    ok = false;
  } else nameErr.innerText = "";

  if (!email.value) {
    emailErr.innerText = "Vui lòng nhập email";
    ok = false;
  } else emailErr.innerText = "";

  if (!msg.value) {
    msgErr.innerText = "Vui lòng nhập nội dung";
    ok = false;
  } else msgErr.innerText = "";

  return ok;
}
