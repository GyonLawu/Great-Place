const mongoose = require("mongoose");
const Place = require("../models/place");
// const hereMaps = require("../utils/hereMaps");
const { geometry } = require("../utils/hereMaps");

//connect to mongodb
mongoose
  .connect("mongodb://127.0.0.1/bestpoints")
  .then((result) => {
    console.log("connected to mongodb");
  })
  .catch((err) => {
    console.log(err);
  });

async function seedPlaces() {
  const places = [
    {
      title: "Taman Mini Indonesia Indah",
      price: 20000,
      description: "Taman hiburan keluarga dengan berbagai replika bangunan dari seluruh Indonesia",
      location: "Taman Mini Indonesia Indah, Jakarta",
      image: "https://tamanmini.com/taman_jelajah_indonesia/wp-content/uploads/2023/07/greentugu.jpg",
    },
    {
      title: "Pantai Kuta",
      price: 0,
      description: "Pantai yang terkenal di Bali dengan pemandangan sunset yang indah",
      location: "Pantai Kuta, Kuta, Badung Regency, Bali",
      image: "https://www.vrmtrans.com/uploads/1/1/8/8/118807531/anyconv-com-pantai-kuta-169_orig.webp",
    },
    {
      title: "Borobudur",
      price: 0,
      description: "Candi Buddha terbesar di dunia yang terletak di Magelang, Jawa Tengah",
      location: "Borobudur, Magelang, Central Java",
      image: "https://torch.id/cdn/shop/articles/Artikel_173_-_Preview.webp?v=1713644561",
    },
    {
      title: "Kawah Putih",
      price: 0,
      description: "Kawah vulkanik dengan danau berwarna putih di Bandung, Jawa Barat",
      location: "Kawah Putih, Ciwidey, West Java",
      image: "https://asset-2.tribunnews.com/travel/foto/bank/images/keindahan-kawah-putih-di-bandung.jpg",
    },
    {
      title: "Malioboro",
      price: 0,
      description: "Jalan utama di Yogyakarta dengan berbagai toko dan kuliner khas",
      location: "Jl. Malioboro, Yogyakarta City, Special Region of Yogyakarta",
      image: "https://ik.imagekit.io/tvlk/blog/2020/09/Malioboro.jpg?tr=q-70,c-at_max,w-500,h-250,dpr-2",
    },
    {
      title: "Pantai Tanjung Aan",
      price: 10000,
      description: "Pantai dengan pasir berwarna putih dan air laut yang jernih di Lombok, Nusa Tenggara Barat",
      location: "Pantai Tanjung Aan, Lombok, West Nusa Tenggara",
      image: "https://travelspromo.com/wp-content/uploads/2022/02/Keindahan-Pemandangan-Pantai-Tanjung-Aan.-Foto-Gmap-Hieu-Nguyen.jpg",
    },
    {
      title: "Bukit Bintang",
      price: 0,
      description: "Kawasan perbelanjaan dan hiburan di Kuala Lumpur, Malaysia",
      location: "Bukit Bintang, Kuala Lumpur, Federal Territory of Kuala Lumpur, Malaysia",
      image: "https://asset.kompas.com/crops/1nPTzCce4p7wMVCjvqDZCECV2wY=/0x0:1800x1200/1200x800/data/photo/2023/08/18/64df47c044dc6.jpg",
    },
    {
      title: "Candi Prambanan",
      price: 25000,
      description: "Candi Hindu terbesar di Indonesia yang terletak di Yogyakarta",
      location: "Candi Prambanan, Sleman, Special Region of Yogyakarta",
      image: "https://awsimages.detik.net.id/community/media/visual/2024/03/11/wisata-candi-prambanan-tutup-ssaat-nyepi_169.jpeg?w=650",
    },
    {
      title: "Danau Toba",
      price: 0,
      description: "Danau vulkanik terbesar di Indonesia yang terletak di Sumatera Utara",
      location: "Danau Toba, North Sumatra",
      image: "https://torch.id/cdn/shop/articles/Artikel_170_-_Preview.jpg?v=1713641039&width=1100",
    },
    {
      title: "Kawah Ijen",
      price: 100000,
      description: "Kawah vulkanik dengan fenomena blue fire di Banyuwangi, Jawa Timur",
      location: "Kawah Ijen, Banyuwangi, East Java",
      image: "https://static.promediateknologi.id/crop/0x0:0x0/750x500/webp/photo/p1/260/2023/10/18/kawah-ijen-1694471239.png",
    },
    {
      title: "Pantai Sanur",
      price: 0,
      description: "Pantai di Bali yang cocok untuk berenang dan melihat matahari terbit",
      location: "Pantai Sanur, Denpasar, Bali",
      image: "https://www.nusabali.com/article_images/114188/lanjutan-penataan-pantai-sanur-dibuat-jalur-khusu-2022-03-19-091723_0.jpg",
    },

    {
      title: "Candi Borobudur",
      price: 25000,
      description: "Candi Buddha terbesar di dunia yang terletak di Magelang, Jawa Tengah",
      location: "Candi Borobudur, Borobudur, Magelang, Central Java",
      image: "https://torch.id/cdn/shop/articles/Artikel_173_-_Preview.webp?v=1713644561",
    },
    {
      title: "Pulau Komodo",
      price: 5000000,
      description: "Pulau di Indonesia yang terkenal dengan komodo, hewan terbesar di dunia",
      location: "Pulau Komodo, East Nusa Tenggara",
      image: "https://asset.kompas.com/crops/vdZhnhd65omILwbPWGk6C_Vdsp0=/0x0:780x520/1200x800/data/photo/2019/09/26/5d8c64544d656.jpg",
    },
    {
      title: "Taman Nasional Gunung Rinjani",
      price: 150000,
      description: "Taman nasional yang terletak di Lombok dan memiliki gunung tertinggi kedua di Indonesia",
      location: "Taman Nasional Gunung Rinjani, Lombok, West Nusa Tenggara",
      image: "https://picture.triptrus.com/image/2014/06/taman-nasional-gunung-rinjani-6.jpeg",
    },
    {
      title: "Bukit Tinggi",
      price: 0,
      description: "Kota kecil yang terletak di Sumatera Barat dengan arsitektur khas Eropa",
      location: "Bukit Tinggi, West Sumatra",
      image: "https://bukittinggikota.go.id/assets/images/resources/jg.jpeg",
    },
    {
      title: "Pulau Weh",
      price: 0,
      description: "Pulau yang terletak di ujung barat Indonesia dengan keindahan bawah laut yang luar biasa",
      location: "Pulau Weh, Sabang, Aceh",
      image: "https://static.cdntap.com/tap-assets-prod/wp-content/uploads/sites/24/2022/02/FOTO-LEAD-800X396-17.jpg",
    },
    {
      title: "Taman Safari Indonesia",
      price: 0,
      description: "Taman hiburan keluarga dengan berbagai satwa liar di Cisarua, Bogor",
      location: "Taman Safari Indonesia, Cisarua, West Java",
      image: "https://edensorhills.com/wp-content/uploads/2022/12/Taman-Safari-Indonesia-Bogor.jpg",
    },
    {
      title: "Gunung Merbabu",
      price: 50000,
      description: "Gunung yang terletak di Jawa Tengah dengan pemandangan matahari terbit yang indah",
      location: "Gunung Merbabu, Central Java",
      image: "https://resort.co.id/wp-content/uploads/2025/08/WhatsApp-Image-2025-08-12-at-16.39.09.jpeg",
    },
    {
      title: "Pulau Lombok",
      price: 0,
      description: "Pulau di Indonesia yang terkenal dengan keindahan pantainya",
      location: "Pulau Lombok, West Nusa Tenggara",
      image: "https://suarapemerintah.id/wp-content/uploads/2021/03/akhirnya-lombok-raih-predikat-destinasi-wisata-halal-terbaik-dunia-ejTKgIgrks-696x461.jpg",
    },
    {
      title: "Tanjung Lesung",
      price: 100000,
      description: "Kawasan wisata pantai di Banten yang cocok untuk bersantai dan berenang",
      location: "Tanjung Lesung, Pandeglang, Banten",
      image: "https://asset.kompas.com/crops/gsgV5fktAKxTNxB76d0YRhc2MjU=/0x0:0x0/1200x800/data/photo/2022/12/18/639f23a51ec6c.jpg",
    },
  ];

  try {
    const newPlace = await Promise.all(places.map(async place => {
      let geoData = await geometry(place.location);
      if (!geoData) {
        geoData = { type: "Point", coordinates: [116.32883, -8.90952] };
      }
      return { ...place, author: "6913fcd110b1b36c407f3c53", 
        images: {
        url: "public\\images\\image-1763298550495-11296652.jpg",
        filename: "image-1763298550495-11296652.jpg",
      },
      geometry: geoData,
     };
    }));

    await Place.deleteMany({});
    await Place.insertMany(newPlace);
    console.log("Data berhasil disimpan");
  } catch (err) {
    console.log("Terjadi kesalahan saat menyimpan data:", err);
  } finally {
    mongoose.disconnect();
  }
}

seedPlaces();
