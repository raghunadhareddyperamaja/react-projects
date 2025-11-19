import React, {Component} from "react"
class Welcome extends Component{
    state = {
        course:"React JS, Java...",
    }

    render(){
        return(
        <div>
            <select onChange={(e)=>this.setState({course:e.target.value})}>
                <option value="Java">Java</option>
                <option value="Python">Python</option>
                <option value="Mern">Mern</option>
            </select>

            <h1>Welcome to {this.state.course}</h1>
        </div>
        );
    }
}
export default Welcome