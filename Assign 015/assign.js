class Item {
    constructor(productName, image, rating, sees, price, discount, deliveryDate, deliverytime, service, buys) {
        this.productName = productName;
        this.image = image;
        this.rating = rating;
        this.sees = sees;
        this.price = price;
        this.discount = discount;
        this.deliveryDate = deliveryDate;
        this.deliverytime = deliverytime;
        this.service = service; rating
        this.buys = buys;
    }
};
let p1 = new Item("Samsung 108 cm (43 inches) Crystal 4K Vista Ultra HD Smart LED TV UA43UE81AFULXL",
    "tvA.jpg",
    4.0,
    "3.3k",
    39500,
    39,
    "Thu, 25 Sept,",
    "7am - 9pm",
    "Service: Brand Installation",
    "100"
);
let p2 = new Item("Xiaomi 138 cm (55 inch) FX Ultra HD 4K Smart LED Fire TV L55MB-FIN",
    "tvB.jpg",
    3.9,
    "3.3k",
    48999,
    40,
    "Thu, 25 Sept,",
    "7am - 9pm",
    "Service: Brand Installation",
    "50"
);
let p3 = new Item("Xiaomi 138 cm (55 inch) X Ultra HD 4K Smart Google LED TV L55MB-AIN",
    "tvC.png",
    4.0,
    "3.3k",
    48999,
    31,
    "FThu, 25 Sept,",
    "7am - 9pm",
    "Service: Brand Installation",
    "50"
);
let p4 = new Item("Samsung 80 cm (32 inches) HD Smart LED TV UA32H4550FUXXL",
    "tvD.png",
    4.0,
    "3.3k",
    17900,
    39,
    "FThu, 25 Sept,",
    "7am - 9pm",
    "Service: Brand Installation",
    "1k"
);


let arr = [p1, p2, p3, p4];
for (let i = 0; i < arr.length; i++) {
    let product = arr[i];

    let box = document.createElement("div");
    box.setAttribute("class", "item_Box");

    let imageDiv = document.createElement("div");
    imageDiv.setAttribute("class", "image_Div");

    let productImage = document.createElement("img");
    productImage.setAttribute("src", product.image);

    box.appendChild(imageDiv);
    imageDiv.appendChild(productImage);



    // ----------------------details--------------------->
    let details = document.createElement("div");
    details.setAttribute("class", "details");

    let productName = document.createElement("h1");
    productName.setAttribute("class", "productName");
    productName.innerHTML = product.productName;

    let rating = document.createElement("p");
    rating.setAttribute("class", "rating");
    rating.innerHTML = product.rating;
    for (let j = 1; j <= 5; j++) {
        let count = Number(Math.round(product.rating));
        if (j <= count) {
            rating.innerHTML += '<i class="fa-solid fa-star"></i>';
        } else {
            rating.innerHTML += '<i class="fa-regular fa-star"></i>';
        }
    };

    rating.innerHTML += `&nbsp <span class="sees">(${product.sees})</span>`;

    let bought = document.createElement("p");
    bought.setAttribute("class", "bought");
    bought.innerText = `${product.buys}+ bought in past month`;
    let price = document.createElement("p");
    price.setAttribute("class", "price");
    price.innerHTML = `  <span class="lastPrice">${Math.floor(product.price - (product.price * (product.discount / 100)))}</span>
M.R.P:<span class="firstPrice">${product.price}</span>
<span class="discount">(${product.discount}% off)</span>`;

    let deliverytime = document.createElement("p");
    deliverytime.setAttribute("class", "deliveryTime");
    deliverytime.innerHTML = `FREE delivery as soon as
<span class="deliveryDate">${product.deliveryDate}</span>`;

    let deliveryTime = document.createElement("p");
    deliveryTime.innerHTML = `<span class="deliveryDate">${product.deliverytime}</span>`;

    let service = document.createElement("p");
    service.setAttribute("class", "service");
    service.innerText = product.service;

    let addBtn = document.createElement("button");
    addBtn.setAttribute("class", "cartAddBtn");
    addBtn.innerText = "Add to cart";

    box.appendChild(details);
    details.appendChild(productName);
    details.appendChild(rating);
    details.appendChild(bought);
    details.appendChild(price);
    details.appendChild(deliverytime);
    details.appendChild(deliveryTime);
    details.appendChild(service);
    details.appendChild(addBtn);
    document.getElementById("flipCart").appendChild(box);
};
