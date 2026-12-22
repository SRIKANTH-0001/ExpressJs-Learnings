//--- Handling Request and Response objects in ExpressJs

    //I.Request Object - often abbreviated as "req",used to work with various properties of incoming Request

        const express=require('express');
        const app=express();

    //1.Accessing the Query Parameters --> with the help of "req.query" we can access the key-value pairs in the url comes after "?"

        /* app.get('/search',(req,res)=>{
            const queryParam=req.query.gender;

            //Where,  gender is the key which we sholud use in the url after "?"
            if(queryParam){
                res.send(`Received Query param : `+queryParam)
            }else{
                res.status(404).send("Query Param 'q' is Required to process this request...")
            }
        })

        app.listen(9000,()=>{
            console.log("server is listening at port http://localhost:9000");
        }) */

    //2. Accessing the route Params - Route params are the direct values given in the url like..,/shirt/23 can accessed using "req.params"
        
        /* app.get('/admin/:id',(req,res)=>{
            const adminId=req.params.id;

            if(Number(adminId)){
                res.send("You have entered the Admin ID as : "+adminId);
            }else{
                res.status(400).send("Something went wrong at your Side...");
            }
        })

        app.listen(9000,()=>{
            console.log("server is listening at port http://localhost:9000");
        }) */

    //3. Accessing the request body - Here,we'll make use of Built-in middleware like..,express.json()
    
        /*  app.use(express.json());

        app.post('/profile',(req,res)=>{
            const reqBody=req.body;

            if(reqBody){
                res.send(`Obtained Data from request Body : `+JSON.stringify(reqBody));
            }else{
                res.status(404).send("Something Went Wrong!...");
            }
        });

        app.listen(9000,()=>{
            console.log("server is listening at port http://localhost:9000");
        }) */

    //4. Accessing Http Method - by using the "req.method" we can find the request method

        /* app.all('/method',(req,res)=>{
            const reqMethod=req.method;

            if(reqMethod){
                res.send(`Obtained Method from User Request : `+reqMethod);
            }else{
                res.status(404).send("Something Went Wrong!...");
            }
        });

        app.listen(9000,()=>{
            console.log("server is listening at port http://localhost:9000");
        }); */

        //Check it in PostMan it's Working
    
    //5. Accessing the request URL - using "req.url" we can access the requesting url

        app.get('/request-url',(req,res)=>{
            const reqURL=req.url;

            if(reqURL){
                res.send(`Your Requesting url is : `+reqURL);
            }else{
                res.status(404).send("Something Went Wrong!...");
            }
        });

        app.listen(9000,()=>{
            console.log("server is listening at port http://localhost:9000");
        })

    //6. Accessing the Request Headers - with the help of "req.headers" we can get the headers
        app.get('/headers',(req,res)=>{
            const reqHeaders=req.headers;

            if(reqHeaders){
                res.send(`Headers present in your Request : `+JSON.stringify(reqHeaders));
            }else{
                res.status(404).send("Something Went Wrong!...");
            }
        });

        app.listen(9000,()=>{
            console.log("server is listening at port http://localhost:9000");
        })