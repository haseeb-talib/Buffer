 const button = document.getElementById("fixed-btn");
    const body = document.body;

    

    const togglebtn=(color)=>{
            document.body.style.backgroundColor=color;
        
    }
    
    
    button.addEventListener("click",function(){

        const currentColor=document.body.style.backgroundColor;
        if(currentColor==="black"){
            togglebtn("white");
        }else {
            togglebtn("black");
        }
        console.log(currentColor);
    
    })

