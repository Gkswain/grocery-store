import logo from './logo.png'
import amul from './amul.png'
import apple from './apple.png'
import aboutImage from './about.jpg'
import banner2 from './banner2.jpg'
import app from './app.jpg'
import play from './play.jpg'
import food from './food.png'
import vegetable from './vegetable.png'
import seafood from './seafood.png'
import fastfood from './fastfood.png'
import daily from './daily.png'
import banana from './banana.png'
import banana1 from './banana1.png'
import beef from './beef.png'
import bottles from './bottles.png'
import bread from './bread.png'
import broccoli from './broccoli.png'
import butter from './butter.png'
import cabbage from './cabbage.png'
import capsicum from './capsicum.png'
import carrot from './carrot.png'
import cheese from './cheese.png'
import cheese1 from './cheese1.png'
import chickenbreast from './chicken-breast.png'
import coca from './coca.png'
import eggplant from './eggplant.png'
import eggs from './eggs.png'
import eggs1 from './eggs1.png'
import fanta from './fanta.png'
import grapes from './grapes.png'
import grapes1 from './grapes1.png'
import kale from './kale.png'
import kiwi from './kiwi.png'
import lettuce from './lettuce.png'
import maggi from './maggi.png'
import maggi1 from './maggi1.png'
import maggi2 from './maggi2.png'
import mango from './mango.png'
import milk from './milk.png'
import onion from './onion.png'
import orange from './orange.png'
import paneer from './paneer.png'
import paneer1 from './paneer1.png'
import payment from './payment.png'
import pepsi from './pepsi.png'
import pineapple from './pineapple.png'
import potato from './potato.png'
import potato1 from './potato1.png'
import potato2 from './potato2.png'
import potato3 from './potato3.png'
import salmon from './salmon.png'
import seven from './seven.png'
import sprite from './sprite.png'
import shrimp from './shrimp.png'
import spinach from './spinach.png'
import strawberry from './strawberry.png'
import tilapia from './tilapia.png'
import tofu from './tofu.png'
import tomato from './tomato.png'
import tomato1 from './tomato1.png'
import yogurt from './yogurt.png'

export const assets = {
    logo, banner2, payment, app, play, aboutImage
}

export const categories = [
    {
        id:1,
        name:'Fruits',
        image:food,
        bgColor:'lightblue',
    },
    {
        id:2,
        name:'Vegetables',
        image:vegetable,
        bgColor:'#be93d4',
    },
    {
        id:3,
        name:'Seafood',
        image:seafood,
        bgColor:'lightpink',
    },
    {
        id:4,
        name:'Beverages',
        image:fastfood,
        bgColor:'lightgray',
    },
    {
        id:5,
        name:'Daily-Products',
        image:daily,
        bgColor:'lightgreen',
    },
]

export const products = [
    {
        id:1,
        name:'Amul',
        price:35,
        images:[amul],
        quantity: '1 Packet',
        description:'Daily products are items that people use regularly to meet their basic needs and maintain a comfortable lifestyle. These products play an essential role in modern life, helping individuals stay healthy, productive, and organized.',
        category:'Daily Products',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:2,
        name:'Apple',
        price:95,
        images:[apple],
        quantity: '1 Kg',
        description:'Fruits are the edible, often sweet or juicy parts of plants that develop from flowers and contain seeds. Common examples include apples, bananas, grapes, mangoes, and berries',
        category:'Fruits',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:3,
        name:'Banana',
        price:45,
        images:[banana,banana1],
        quantity: '1 Kg',
        description:'Fruits are the edible, often sweet or juicy parts of plants that develop from flowers and contain seeds. Common examples include apples, bananas, grapes, mangoes, and berries',
        category:'Fruits',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:4,
        name:'Beef',
        price:182,
        images:[beef],
        quantity: '1 Kg',
        description:'Seafood has been an essential part of the human diet for thousands of years. It includes a wide variety of edible marine life such as fish, shrimp, crabs, oysters, and seaweed',
        category:'Seafood',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:5,
        name:'Bottles',
        price:12,
        images:[bottles],
        quantity: '10 Piece',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:6,
        name:'Bread',
        price:18,
        images:[bread],
        quantity: '1 Packet',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:7,
        name:'Broccoli',
        price:65,
        images:[broccoli],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:8,
        name:'Butter',
        price:18,
        images:[butter],
        quantity: '1 Packet',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:9,
        name:'Cabbage',
        price:25,
        images:[cabbage],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:10,
        name:'Capsicum',
        price:25,
        images:[capsicum],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:11,
        name:'Carrot',
        price:40,
        images:[carrot],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:12,
        name:'Cheese',
        price:35,
        images:[cheese,cheese1],
        quantity: '1 Packet',
        description:'Daily products are items that people use regularly to meet their basic needs and maintain a comfortable lifestyle. These products play an essential role in modern life, helping individuals stay healthy, productive, and organized.',
        category:'Daily Products',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:13,
        name:'Chicken Breast',
        price:150,
        images:[chickenbreast],
        quantity: '1 Kg',
        description:'Seafood has been an essential part of the human diet for thousands of years. It includes a wide variety of edible marine life such as fish, shrimp, crabs, oysters, and seaweed',
        category:'Seafood',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:14,
        name:'Coca Cola',
        price:45,
        images:[coca],
        quantity: '1 Liter',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:15,
        name:'Eggplant',
        price:20,
        images:[eggplant],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:16,
        name:'Eggs',
        price:10,
        images:[eggs,eggs1],
        quantity: '1 Piece',
        description:'Daily products are items that people use regularly to meet their basic needs and maintain a comfortable lifestyle. These products play an essential role in modern life, helping individuals stay healthy, productive, and organized.',
        category:'Daily Products',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:17,
        name:'Fanta',
        price:45,
        images:[fanta],
        quantity: '1 Liter',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'no',
        inStock:'true',
        recent:'yes',
    },
    {
        id:18,
        name:'Grapes',
        price:75,
        images:[grapes,grapes1],
        quantity: '1 Kg',
        description:'Fruits are the edible, often sweet or juicy parts of plants that develop from flowers and contain seeds. Common examples include apples, bananas, grapes, mangoes, and berries',
        category:'Fruits',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:19,
        name:'Kale',
        price:25,
        images:[kale],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'no',
        inStock:'true',
        recent:'yes',
    },
    {
        id:20,
        name:'Kiwi',
        price:75,
        images:[kiwi],
        quantity: '1 Kg',
        description:'Fruits are the edible, often sweet or juicy parts of plants that develop from flowers and contain seeds. Common examples include apples, bananas, grapes, mangoes, and berries',
        category:'Fruits',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:21,
        name:'Lettuce',
        price:25,
        images:[lettuce],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'no',
        inStock:'true',
        recent:'yes',
    },
    {
        id:22,
        name:'Maggi',
        price:15,
        images:[maggi,maggi1,maggi2],
        quantity: '1 Packet',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:23,
        name:'Mango',
        price:100,
        images:[mango],
        quantity: '1 Kg',
        description:'Fruits are the edible, often sweet or juicy parts of plants that develop from flowers and contain seeds. Common examples include apples, bananas, grapes, mangoes, and berries',
        category:'Fruits',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:24,
        name:'Milk',
        price:37,
        images:[milk],
        quantity: '1 Packet',
        description:'Daily products are items that people use regularly to meet their basic needs and maintain a comfortable lifestyle. These products play an essential role in modern life, helping individuals stay healthy, productive, and organized.',
        category:'Daily Products',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:25,
        name:'Onion',
        price:30,
        images:[onion],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:26,
        name:'Orange',
        price:100,
        images:[orange],
        quantity: '1 Kg',
        description:'Fruits are the edible, often sweet or juicy parts of plants that develop from flowers and contain seeds. Common examples include apples, bananas, grapes, mangoes, and berries',
        category:'Fruits',
        mostOrdered:'no',
        inStock:'true',
        recent:'yes',
    },
    {
        id:27,
        name:'Paneer',
        price:400,
        images:[paneer,paneer1],
        quantity: '1 Kg',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:28,
        name:'Pepsi',
        price:40,
        images:[pepsi],
        quantity: '1 Liter',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:29,
        name:'Pineapple',
        price:130,
        images:[pineapple],
        quantity: '1 Kg',
        description:'Fruits are the edible, often sweet or juicy parts of plants that develop from flowers and contain seeds. Common examples include apples, bananas, grapes, mangoes, and berries',
        category:'Fruits',
        mostOrdered:'no',
        inStock:'true',
        recent:'yes',
    },
    {
        id:30,
        name:'Potato',
        price:20,
        images:[potato,potato1,potato2,potato3],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:31,
        name:'Salmon',
        price:250,
        images:[salmon],
        quantity: '1 Kg',
        description:'Seafood has been an essential part of the human diet for thousands of years. It includes a wide variety of edible marine life such as fish, shrimp, crabs, oysters, and seaweed',
        category:'Seafood',
        mostOrdered:'yes',
        inStock:'true',
        recent:'yes',
    },
    {
        id:32,
        name:'Seven Up',
        price:50,
        images:[seven],
        quantity: '1 Liter',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:33,
        name:'Shrimp',
        price:500,
        images:[shrimp],
        quantity: '1 Kg',
        description:'Seafood has been an essential part of the human diet for thousands of years. It includes a wide variety of edible marine life such as fish, shrimp, crabs, oysters, and seaweed',
        category:'Seafood',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:34,
        name:'Spinach',
        price:35,
        images:[spinach],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:35,
        name:'Sprite',
        price:40,
        images:[sprite],
        quantity: '1 Liter',
        description:'Beverages are liquids that people drink to quench thirst, refresh the body, and provide nourishment. They play an important role in daily life by helping maintain hydration, supporting health, and offering enjoyment.',
        category:'Beverages',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:36,
        name:'Strawberry',
        price:130,
        images:[strawberry],
        quantity: '1 Kg',
        description:'Fruits are the edible, often sweet or juicy parts of plants that develop from flowers and contain seeds. Common examples include apples, bananas, grapes, mangoes, and berries',
        category:'Fruits',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:37,
        name:'Tilapia',
        price:200,
        images:[tilapia],
        quantity: '1 Kg',
        description:'Seafood has been an essential part of the human diet for thousands of years. It includes a wide variety of edible marine life such as fish, shrimp, crabs, oysters, and seaweed',
        category:'Seafood',
        mostOrdered:'no',
        inStock:'true',
        recent:'no',
    },
    {
        id:38,
        name:'Tofu',
        price:37,
        images:[tofu],
        quantity: '1 Packet',
        description:'Daily products are items that people use regularly to meet their basic needs and maintain a comfortable lifestyle. These products play an essential role in modern life, helping individuals stay healthy, productive, and organized.',
        category:'Daily Products',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:39,
        name:'Tomato',
        price:30,
        images:[tomato,tomato1],
        quantity: '1 Kg',
        description:'Vegetables are edible parts of plants that are commonly used in cooking and are an essential part of a healthy diet.',
        category:'Vegetables',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
    {
        id:40,
        name:'Yogurt',
        price:25,
        images:[yogurt],
        quantity: '1 Packet',
        description:'Daily products are items that people use regularly to meet their basic needs and maintain a comfortable lifestyle. These products play an essential role in modern life, helping individuals stay healthy, productive, and organized.',
        category:'Daily Products',
        mostOrdered:'yes',
        inStock:'true',
        recent:'no',
    },
] 
