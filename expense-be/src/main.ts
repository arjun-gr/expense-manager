import express, { Request, Response } from 'express';
import userRouter from './routes/user.routes'
import { handleErrors } from './middleware/error-handler';
import bankRouter from './routes/bank.routes';
import categoryRouter from './routes/category.routes';
import "dotenv/config"
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json())

app.use('/api', userRouter)

app.use('/api', bankRouter)

app.use('/api', categoryRouter)

app.get('/', (req:Request, res:Response) => {
    res.status(200).json({
        success:false,
        message: 'Server hit successfull'
    })
})

app.use(handleErrors)

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})