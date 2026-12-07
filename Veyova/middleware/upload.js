import { CloudinaryStorage } from "multer-storage-cloudinary-v2";
import cloudinary from "../config/cloudinary.js";
import multer from "multer";


const storage = new CloudinaryStorage({
    cloudinary,
    params:{
        folder:"VEYOVA",
        allowed_formats:["jpg","jpeg","png","webp"],
    },
});

const upload = multer({
    storage,
    limits:{
        fileSize: 5 * 1024 * 1024,
    },
});

export default upload;