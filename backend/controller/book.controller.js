const BookModel=require('../Schema/Book.model')
const cloudinary=require('../cloudinary')


module.exports.addBook=async(req,res)=>{
    try {
        const {title,caption,image,rating}=req.body;
        if(!title || !caption || !rating || !image){
            return res.status(400).json({message:"Please provide all the fields"})
        }
        const uploadResponse=await cloudinary.uploader.upload(image)
        const imageUrl=uploadResponse.secure_url
        const newBook=await BookModel.create({
            title,caption,rating,image:imageUrl,user:req.user._id
        })
        return res.status(200).json({message:"Book added successfully",newBook})
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message})
    }
}


module.exports.fetchAllBooks=async(req,res)=>{
    try {
        const page=req.query.page || 1
        const limit=req.query.limit || 5
        const skip=(page-1)*limit
        const books=await BookModel.find().sort({createdAt:-1}).skip(skip).limit(limit).populate("user","username profilePic")
        const total=await BookModel.countDocuments()
        return res.status(200).json({
            books,currentPage:page,totalBooks:total,totalPages:Math.ceil(total/limit)
        })
    } catch (error) {
        console.log("Error could not fetch books")
        return res.status(500).json({message:error.message})
    }
}

module.exports.deleteBook=async(req,res)=>{
    try {
        const bookId=req.params.id
        const book=await BookModel.findById(bookId)
        if(!book){
            return res.status(400).json({message:"Could not find the book"})
        }
        if(book.user.toString()!=req.user._id.toString()){
            return res.status(403).json({message:"You are not authorized to delete the book"})
        }
        if(book.image && book.image.includes('cloudinary')){
            try {
                const publicId=book.image.split("/").pop().split(".")[0];
                await cloudinary.uploader.destroy(publicId)
            } catch (error) {
                console.log("Error in deleting the image")
                return res.status(400).json({message:error.message})
            }
        }   
        await BookModel.findByIdAndDelete(bookId)
        return res.status(200).json({message:"Book deleted successfully"})
    } catch (error) {
        console.log("Could not delete the book")
        return res.status(500).json({message:error.message})
    }
}


module.exports.recommendations = async (req, res) => {
  try {
    const books = await BookModel.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('user');

    return res.status(200).json({
      message: "Books fetched successfully",
      books,
      currentPage: 1,
      totalBooks: books.length,
      totalPages: 1
    });
  } catch (error) {
    console.log("Could not get recommended books", error.message);
    return res.status(400).json({ message: error.message });
  }
};
