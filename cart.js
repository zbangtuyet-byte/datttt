// ===== GIỎ HÀNG (dùng chung cho mọi trang) =====
// Cần nạp js/ds.js TRƯỚC file này.
let giohang = JSON.parse(localStorage.getItem('giohang_Storage')) || [];

function luuGio() {
    localStorage.setItem('giohang_Storage', JSON.stringify(giohang));
}

// Thêm sản phẩm theo id: có rồi thì +1, chưa có thì thêm dòng mới
function addCart(id) {
    const sp = giohang.find(x => x.id === id);
    if (sp) {
        sp.sl++;
    } else {
        const goc = ds.find(x => x.id === id);
        if (!goc) return;
        giohang.push({ ...goc, sl: 1 });
    }
    luuGio();
    alert('Đã thêm vào giỏ hàng!');
    viewCart();
}

// Vẽ bảng giỏ hàng (chỉ chạy ở trang có bảng #addCart)
function viewCart() {
    const tbody = document.getElementById('addCart');
    if (!tbody) return;

    let kq = '';
    let tongtien = 0;
    for (let i = 0; i < giohang.length; i++) {
        const p = giohang[i];
        const thanhtien = p.gia * p.sl;
        tongtien += thanhtien;
        kq += `
        <tr>
            <td>${i + 1}</td>
            <td>${p.ten}</td>
            <td><img src="image/${p.hinh}" alt="${p.ten}"></td>
            <td>${p.sl}</td>
            <td>${p.gia.toLocaleString('vi-VN')}đ</td>
            <td>${thanhtien.toLocaleString('vi-VN')}đ</td>
            <td><button class="remove_button" onclick="xoaSP(${i})">Xóa</button></td>
        </tr>`;
    }
    tbody.innerHTML = kq || '<tr><td colspan="7">Giỏ hàng đang trống</td></tr>';
    document.getElementById('tongtien').innerText = tongtien.toLocaleString('vi-VN') + 'đ';
}

function xoaSP(i) {
    giohang.splice(i, 1);
    luuGio();
    viewCart();
}

viewCart();