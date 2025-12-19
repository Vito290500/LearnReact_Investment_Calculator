import { useState } from "react"
import InputForm from "./input";

export default function Form({ handleOnChange }){

    return <section id="user-input">
        <div className="input-group">
            <InputForm 
                nameField='Initial Investment' 
                nameValue='initialInvestment' 
                onChange={handleOnChange} 
                step='1'/
            >
            <InputForm 
                nameField='Annual Investment'
                nameValue='annualInvestment' 
                onChange={handleOnChange} 
                step='1'
            />
        </div>
        <div className="input-group">
            <InputForm 
                nameField='Expected Return' 
                nameValue='expectedReturn' 
                onChange={handleOnChange} 
                step='0.1'
            />
            <InputForm 
                nameField='Duration' 
                nameValue='duration' 
                onChange={handleOnChange} 
                step='1'
            />
        </div>
    </section>
}