import multer from "multer";

// store files temporarily
const storage = multer.diskStorage({});

const upload = multer({ storage });

export default upload;