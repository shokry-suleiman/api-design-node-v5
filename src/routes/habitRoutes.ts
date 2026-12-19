import Router from 'express';
import { z } from 'zod';
import {validateBody, validateParams} from '../middleware/validation.ts';

const createHabitSchema = z.object({
    name:z.string()
})

const completeParamsSchema = z.object({
    id:z.string().max(3)
})

const router = Router();

router.get('/', (req,res)=>{
    res.json({message:'habits'})
})


router.get('/:id', (req,res)=>{
    res.json({message:'got one habit'})
})


router.post('/', validateBody(createHabitSchema), (req,res)=>{
    res.status(201).json({message:'habit created'})
})


router.delete('/:id', validateParams(completeParamsSchema), (req,res)=>{
    res.json({message:'habit deleted'})
})

router.post('/:id/complete', validateParams(completeParamsSchema), validateBody(createHabitSchema), (req,res)=>{
    res.json({message:'habit completed'})
})


export default router;