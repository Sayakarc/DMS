import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});


    
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => {
    
    const cleanName = file.originalname?.split('.')[0]?.replace(/[^a-zA-Z0-9]/g, '_');
    // console.log("Cloudinary Configured:", process.env.CLOUDINARY_CLOUD_NAME);
    return {
      folder: 'dms_uploads',
      resource_type: 'raw', 
      public_id: `${Date.now()}-${cleanName}`,
      access_mode: 'public', 
    };
  },
});


export const upload = multer({ storage,
  limits: {fileSize: 5 * 1024 * 1024},
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
        'application/pdf', 
        'text/plain', 
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword' 
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, TXT, and DOCX are allowed.'));
    }
  }

 });