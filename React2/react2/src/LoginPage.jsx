import React,{Component} from "react";
// we see it with the help of the class based component
export default class LoginPage extends Component{
    constructor(){
        super();
        this.state ={
            count:0,
            count1:0
        }
    }
    
    handleClick =()=>{
        //setState is used to update the state in class component, it is present in cbc
        // setState only accept object
        // for using inbuilt method of cbc or class member  we use this keyword
        this.setState({count: this.state.count+1});
        this.setState({count: this.state.count+6});
        setTimeout(()=>{
            this.setState({count: this.state.count+4});
        },2000)
    }
    render(){
        console.log('re-render')
        return(
            <div>
                <h1>Count: {this.state.count}</h1>
                <button onClick={this.handleClick}>Add</button>
            </div>
        )
    }
}