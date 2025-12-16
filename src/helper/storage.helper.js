import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedImage = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  if (!allowedImage.includes(file.mimetype)) {
    cb(new Error("Invalid Format Image. Only JPG, JPEG, PNG, WEBP"), false);
  } else {
    cb(null, true);
  }
};

export const upload = multer({
  storage,
  fileFilter,
});
