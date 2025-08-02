import React from 'react'
import { CiMap } from "react-icons/ci";
import { FaImages } from "react-icons/fa";
import { FaCreditCard } from "react-icons/fa";
const CardData = [
{
    id: 1,
    img:<CiMap/>,
    title: "Book Library",
    description: "Explore our extensive collection of books and resources.",
    color:"#E74040",
    bgcolor:"#FFDCD1"
},
{
    id: 2,
    img:<FaImages/>,
    title: "Market Analysis",
    description: "Analyze market trends and consumer behavior.",
    color:"#2DC071",
    bgcolor:"#B9EAA8"
},
{
    id: 3,
    img:<FaCreditCard/>,
    title: "Payment Processing",
    description: "Secure and efficient payment processing solutions.",
    color:"#23A6F0",
    bgcolor:"#B2E3FF"
}
]

export default CardData
