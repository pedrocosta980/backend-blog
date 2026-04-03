import { Worker } from "bullmq";
import { sendToUser } from "./notificationSocket.js";

const worker = new Worker("notifications", async job => {
  const { userId, message } = job.data;
  
  sendToUser(userId, message);
}, { connection: { host: "localhost", port: 6379 }, autorun: false });


export default ()=>{
  worker.run();
  console.log("Worker running...")
  worker.on('error', err => {
    // log the error
    console.error(err);
  });
};
