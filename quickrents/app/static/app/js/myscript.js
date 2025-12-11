$('#slider1, #slider2, #slider3').owlCarousel({
    loop: true,
    margin: 20,
    responsiveClass: true,
    responsive: {
        0: {
            items: 5,
            nav: false,
            autoplay: true,
        },
        600: {
            items: 3,
            nav: true,
            autoplay: true,
        },
        1000: {
            items: 5,
            nav: true,
            loop: true,
            autoplay: true,
        }
    }
})

$('.plus-cart').click(function () {
    var id = $(this).attr("pid").toString();
    var eml = this.parentNode.children[2];
    console.log(id);
    $.ajax(
        {
            type: "GET",
            url: "/pluscart",
            data: {
                car_id: id
            },
            success: function (data) {
                eml.innerText = data.quantity
                // document.getElementById("total_quantity").innerText= data.quantity
                document.getElementById("amount").innerText= data.amount
                }
        })
});


$('.minus-cart').click(function () {
    var id = $(this).attr("pid").toString();
    var eml = this.parentNode.children[2];
    console.log(id);
    $.ajax(
        {
            type: "GET",
            url: "/minuscart",
            data: {
                car_id: id
            },
            success: function (data) {
                eml.innerText = data.quantity
                // document.getElementById("total_quantity").innerText= data.quantity
                document.getElementById("amount").innerText= data.amount
                }
        })
});


$('.remove-cart').click(function () {
    var id = $(this).attr("pid").toString();
    var eml = this
    console.log(id);
    $.ajax(
        {
            type: "GET",
            url: "/removecart",
            data: {
                car_id: id
            },
            success: function (data) {
                console.log("delete")
                eml.innerText = data.final_quantity
                // document.getElementById("total_quantity").innerText= data.final_quantity
                document.getElementById("amount").innerText= data.amount
                eml.parentNode.parentNode.parentNode.parentNode.remove()    
            }
        })
});
