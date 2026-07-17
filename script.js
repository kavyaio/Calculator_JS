let buttons =document.querySelectorAll(".button");
        let display=document.querySelector("input");

        // console.log(buttons)
        let total = "";

        buttons.forEach((button)=>{
            // console.log(button)
            button.addEventListener(("click"),()=>{   //here we get buttons value when we click on it 
                console.log(button.innerText);
               
                if(button.innerText == "="){
                    total=eval(total)
                    display.value = total;
                }
                
                else if(button.innerText == "AC")
                {
                    total="";
                    display.value="";
                }
                else if(button.innerText =="C")
                    {
                        
                    }
                else{
                    total = total + button.innerText;
                    display.value= total
                }
            })  
        })