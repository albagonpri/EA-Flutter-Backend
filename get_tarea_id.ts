import mongoose from 'mongoose';
import Tarea from './src/models/Tarea';
import { config } from './src/config/config';

async function getOneTarea() {
    await mongoose.connect(config.mongo.url);
    const tarea = await Tarea.findOne();
    if (tarea) {
        console.log('TAREA_ID:', tarea._id.toString());
    } else {
        console.log('No tasks found');
    }
    await mongoose.disconnect();
}

getOneTarea();
