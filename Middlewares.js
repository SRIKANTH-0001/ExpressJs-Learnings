//Types Of Middlewares in ExpressJs

    /* 1.Application-level middleware: Binds to an instance of the app object.
    2.Router-level middleware: Binds to an instance of express.Router().
    3.Error-handling middleware: Special middleware that handles errors.
    4.Built-in middleware: Provided by Express, such as express.json() and express.static().
    5.Third-party  middleware: Provided by the community, like Morgan, for logging.*/

    const express = require('express');
    const app=express();

    //1.Application Level MiddleWares -It's bound to an instance of express()

    /* app.use((req,res,next)=>{
        console.log("Application level Middleware.");
        console.log(`Request method : ${req.method} ,\nURL : ${req.url} ,\nTime : ${Date.now()}`);
        next();        
    })

    app.get('/',(req,res)=>{
        res.send("This is from Application level middleware..")
    })

     app.listen(5000,()=>{
        console.log("Server is listening at Port Number :  http://localhost:5000");
    })

    console.log("----------------------------------------------------------------------"); */
    

    //2.Router level Middlewares-It's bound to an instance of express.Router()

   /*  const router=express.Router();

    router.use((req,res,next)=>{
        console.log("Request URL : "+req.originalUrl);
        next();
    })

    const checkAdmin=(req,res,next)=>{
        if(req.query.role==='admin'){
            next();
        }else{
            res.status(403).send('Access Denied!: Admin Only Allowed...')
        }
    }

    router.get('/',(req,res)=>{
        res.send("This is running from Router level Middleware!..");
    })

    router.get('/admin',checkAdmin,(req,res)=>{
        res.send("Welcome to admin Area")
    })

    app.use('/api',router);

    app.listen(5000,()=>{
        console.log("Server is listening at Port Number :  http://localhost:5000");
    }) */


    //3.Error handling Middleware - This middleware functions has 4 arguments (app.use())

    /* class AppError extends Error{
        constructor(message,statusCode){
            super(message);
            this.statusCode=statusCode;
        }
    }

    app.get('/users/:id',(req,res,next)=>{
        const userId=Number(req.params.id);

        if(Number.isNaN(userId)){
            return next(new AppError('Invalid User Id',400));
        }

        if(userId!==1){
            return next(new AppError('User Not Found',404));
        }

        res.json({id:1,name:'SRIKANTH K'});
    })

    app.use((err, req, res, next) => {
        const statusCode = err.statusCode || 500;

        console.error(`[${req.method} ${req.originalUrl}]`, err.message);

        res.status(statusCode).json({
            success: false,
            error: err.message || 'Internal Server Error',
        });
    });


    app.listen(5000,()=>{
        console.log("Server is listening at Port Number :  http://localhost:5000");
    }) */

    //4.Built-in Middleware - Express provides built-in middleware to handle the tasks like,
                            // express.json() and express.urlencoded() to parse json and url encoded data.

        /* app.use(express.json());

        app.post('/data',(req,res)=>{
            res.send(`Received data : ${JSON.stringify(req.body)}`);
        })


        app.listen(3000,()=>{
            console.log("Server is running at http://localhost:3000");
        }) */

        //It's working and check it consiously in postman

    //5.Third-Party Middlewares- one of the popular third-party middleware is "Morgan"(need to install - npm install morgan)

        const morgan = require('morgan');

        app.use(morgan('combined'));

        app.get('/',(req,res)=>{
            res.send("Logging with the help of Morgan!");
        })
        

        app.listen(3000,()=>{
            console.log("The server is running at http://localhost:3000");
        })



