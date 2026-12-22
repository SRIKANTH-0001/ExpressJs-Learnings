//II. Handling with Response Objects in ExpressJs

    const express=require('express');
    const app=express(); 

    //1. Sending response - Response can be sent in the form of HTML,Plain Text and JSON format

        /* app.get('/',(req,res)=>{
            res.send("Server is waiting for Your request.......\nWaiting...🔃")
        })

        app.get('/text',(req,res)=>{
            res.send("Text response is sent successfully....")
            console.log("Text done");
            
        })

        app.get('/html',(req,res)=>{
            res.send('<h3>HTML response is sent SuccessFully...</h3><h1>🎁</h1>')
            console.log("HTML done");
        })

        app.get('/json',(req,res)=>{
            res.send({message:"JSON response is sent Successfully",status:"Success"});
            console.log("JSON done");
        })

        app.listen(4000,()=>{
            console.log("Server is Listening at http://localhost:4000 ");
        }) */

    //2.Sending Response as Status - It's possible by using res.status

        /* app.get('/status',(req,res)=>{
            res.status(404).send("Something Went Wrong!...");
        });

        app.listen(9000,()=>{
            console.log("server is listening at port http://localhost:9000");
        }) */

    //3. Redirecting to a New URL - we can use res.redirect()
        /*app.get('/srikanth',(req,res)=>{
            res.redirect('https://srikanth-codes-rtxz.onrender.com')
        });

        app.listen(9000,()=>{
            console.log("server is listening at port http://localhost:9000");
        }) */

    //4. Sending the response as a file - res.sendFile() can be used to send the response as a file
        const path=require('path');

        app.get('/file',(req,res)=>{
            const filePath=path.join(__dirname,'30_hard_english_tongue_twisters.pdf');

            /* Or Directly we can pass like follows,,
                    const filePath=""C:\Users\A112655517\Documents\30_hard_english_tongue_twisters.pdf""
            */
            
            res.sendFile(filePath,(err)=>{
                if(err){
                    console.log("Error in sending File",err);
                    res.status(500).send("Error in sending File...");
                }else{
                    console.log("File Sent Succesfully...");
                }
            })
        });

        app.listen(9000,()=>{
            console.log("server is listening at port http://localhost:9000");
        })
        