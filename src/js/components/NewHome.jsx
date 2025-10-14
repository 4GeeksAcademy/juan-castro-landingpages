import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron"

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import Card from "./Card";
import Footer from "./Footer";

//create your first component
const NewHome = () => {
    return (
        <div className="container-fluid">
            <div>
                <Navbar />
                <Jumbotron />
                <div className="cards-row">
                    <Card />
                    <Card />
                    <Card />
                    <Card />
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default NewHome;