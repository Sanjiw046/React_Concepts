import React, { Component } from 'react'

export default class Home1 extends Component{
    constructor(){
        super();
    }
    //we cant declare here any variabel type, we can declare variable without type
    b=38;
    count =0;
    // function counts() {
    //     count=2;
    // }
    // if we declare any function the we can use it inside the render method whit the help of the this keyword
    render(){
        let d=10;
        return(
            <h1>Hello in Home page</h1>
        )

    }

}
