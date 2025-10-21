import React,{Component} from "react";

export default class App extends Component{
    constructor(){
        super();// its madatory
        console.log("constructed called")
    }
    render(){
        console.log("render callded")
        console.log(<h1>hii</h1>);
        return (
            <div> Hello</div>
        )
    }
}