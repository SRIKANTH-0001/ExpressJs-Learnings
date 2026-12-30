//Routing - It defines the endpoints and links them with specific action.
        // - So,the navigation will happen based on the URL's.

        const express = require('express');
        const app = express();

        app.get('/',(req,res)=>{
            res.send("Welcome.\nThis is our HomePage.")
        })

//Route Parameters - Enable creation dynamic URL's and Captures the values directly from URL's.

    //I.Working with Route Parameters:

        //1. Multiple Route Parameters - by Using req.params.<endPoint-Name>
        /* 
            app.get('/users/:userId/books/:bookId', (req, res) => {
                const userId = req.params.userId;
                console.log("Obtained User ID : "+userId);
                
                const bookId = req.params.bookId;
                console.log("Obtained Book ID : "+bookId);

                res.send(`User ID: ${userId}, Book ID: ${bookId}`);
            });

            app.listen(3000,()=>{
                console.log("Server is listening at http://localhost:3000");
            })
        */

        //2. Optional Route Parameters - use " /results{/:resVal} " for making resVal as Optional and In express 5 "?" is depricated

         /*    app.get('/students/:studentId{/results{/:resVal}}', (req, res) => {
                const { studentId, resVal } = req.params;

                if (resVal === undefined) {
                    return res.send(`Student ${studentId}: result was not provided.`);
                }

                res.send(`Student ${studentId} got ${resVal} marks.`);
            })

            app.listen(4000,()=>{
                console.log("Server is listening at port http://loacalhost/4000");
            }) */

    //II. Working with Route Handlers - It's jsut a function that chooses how app responds to user request on a specific end-point

            //1. Handling the GET requests - These requests are used for retrieving the data from the server.

                /* app.get('/doctors',(req,res)=>{
                    const docDetails=[
                        {
                            docId:1001,
                            docName:"Sabarinathan S"
                        },
                        {
                            docId:1002,
                            docName:"Dhanushu E"
                        },
                        {
                            docId:1003,
                            docName:"Hariharan M"
                        }
                    ];

                    res.json(docDetails)
                });

                app.listen(4000,()=>{
                    console.log("Server is listening at port http://localhost:4000");
                }) */

            //2. Handling POST requests - It's used to send data to the server.Here,We'll use req.body for sending the data.
    
               /*  app.use(express.json());

                app.post('/doctors',(req,res)=>{
                    const newDoctor=req.body;

                    res.status(201).send(`New User ${newDoctor.docName} is added successfully.`);
                })

                app.listen(5000,()=>{
                    console.log("Server is running at http://localhost:5000");
                })
             */

                //Check the working with postman cz,It's Working
            
        //3. Handling patch requests - used to update the part existing data.
                
            /* app.use(express.json());

            let engs=[
                {engId:9001,engName:"Srikanth K"},
                {engId:9002,engName:"Hariharan M"},
                {engId:9003,engName:"Sabari M"}
            ];

            app.patch("/engs/:engId",(req,res)=>{
                const engId=Number(req.params.engId);
                const {engName}=req.body;

                const eng=engs.find((item)=>item.engId===engId);

                if(!eng){
                    return res.status(404).json({message:"Record with given Id is Not found!"});
                }

                if(engName!==undefined){
                    eng.engName=engName;
                }

                return res.json({
                    message:"Record with given Id is Updated Successfully..",
                    data:eng
                });
            });

            app.listen(3000,()=>{
                console.log("Server is running at http://localhost:3000");
            }) */

            // Check by using the postman.And It'll Work


        //4. Handling the put requests - It's used to replace whole existing record

            /* app.use(express.json());

            let engs=[
                {engId:9001,engName:"Srikanth K",engSal:12000},
                {engId:9002,engName:"Hariharan M",engSal:20000},
                {engId:9003,engName:"Sabari M",engSal:4000}
            ];

            app.put("/engs/:engId",(req,res)=>{
                const engId=Number(req.params.engId);
                const {engName,engSal}=req.body;

                const index=engs.findIndex((item)=>item.engId===engId);

                if(index===-1){
                    return res.status(404).json({message:"Record with given Id is Not found!"});
                }

                engs[index]={
                   engId:engId,
                   engName:engName,
                   engSal:engSal
                }
                
                return res.json({
                    message:"Record with given Id is Updated Successfully..",
                    data:engs[index]
                });
            });

            app.listen(3000,()=>{
                console.log("Server is running at http://localhost:3000");
            }) */  //Check By using Postman cz, It's working

        //5.Handling DELETE requests - It's used for removing data from server
            let engs=[
                {engId:9001,engName:"Srikanth K",engSal:12000},
                {engId:9002,engName:"Hariharan M",engSal:20000},
                {engId:9003,engName:"Sabari M",engSal:4000}
            ];

            app.delete("/engs/:engsId",(req,res)=>{
                const engsId=req.params.engsId;

                res.send(`Engineer with given Id ${engsId} is Deleted Successfully...`)
            })

            app.listen(3000,()=>{
                console.log("Server is Listening at http://localhost:3000");
            })