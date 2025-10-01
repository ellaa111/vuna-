import { Leaf, Droplets, Recycle, Heart, CheckCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"

const potSizes = [
  {
    model: "3G",
    shape: "Round",
    height: "1 inch",
    diameter: { bottom: "1.5 inches", top: "2 inches" },
    capacity: "35ml",
    description: "For small and delicate seedlings",
  },
  {
    model: "10G",
    shape: "Round",
    height: "2 inches",
    diameter: { bottom: "3 inches", top: "3 inches" },
    capacity: "350ml",
    description: "Transplanting/ fruits and tree seedlings/ ornamental flowers",
  },
  {
    model: "25G",
    shape: "Round",
    height: "3 inches",
    diameter: { bottom: "4 inches", top: "4 inches" },
    capacity: "750ml",
    description: "Crate for small pots",
  },
]

const benefits = [
  {
    icon: <Recycle className="w-8 h-8 text-green-600" />,
    title: "100% Biodegradable",
    description:
      "Made from natural coconut fiber that completely breaks down in soil, eliminating plastic waste and root disturbance during transplanting.",
  },
  {
    icon: <Leaf className="w-8 h-8 text-green-600" />,
    title: "Sustainable Material",
    description:
      "Sourced from coconut trees that produce 150 coconuts yearly for 60-80 years, making it an infinitely renewable resource.",
  },
  {
    icon: <Droplets className="w-8 h-8 text-blue-600" />,
    title: "Perfect Permeability",
    description:
      "Allows optimal air, water, and root penetration while preventing waterlogging and promoting healthy root development.",
  },
  {
    icon: <Heart className="w-8 h-8 text-red-600" />,
    title: "Nutrient Rich",
    description:
      "Neutral pH (5.2-6.8) with natural iron, potassium, copper, and zinc that nourish plants throughout their growth cycle.",
  },
]

const steps = [
  "Place pots in a drainage tray to catch excess water",
  "Fill with quality soil, cocopeat, or growing media",
  "Sow seeds according to plant requirements",
  "Water thoroughly and cover to maintain humidity",
  "When ready to transplant, plant the entire pot directly in soil",
  "The pot will naturally decompose, feeding your plants",
]

export default function CoconutCoirPotsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Product Showcase Gallery */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Vuna Coconut Coir Pots in Action</h2>
            <p className="text-gray-600">See how our sustainable pots help plants thrive</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-gray-50 rounded-lg p-4 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
              <div className="overflow-hidden rounded-lg mb-3">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-E2E8WL45tV4zjYXzE3U0TwBs2RJLg1.png"
                  alt="Small plant growing in coconut coir pot"
                  width={200}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
              <p className="text-sm text-gray-600 text-center transition-all duration-300 group-hover:text-gray-900 group-hover:font-semibold">
                For small and delicate seedlings
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
              <div className="overflow-hidden rounded-lg mb-3">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2eE1nW8QEZNOAMssRDABg2FzQk08Qm.png"
                  alt="Empty coconut coir pot showing natural fiber texture"
                  width={200}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
              <p className="text-sm text-gray-600 text-center transition-all duration-300 group-hover:text-gray-900 group-hover:font-semibold">
                Transplanting/ fruits and tree seedlings/ ornamental flowers
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
              <div className="overflow-hidden rounded-lg mb-3">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8fuYkhWUUrEXzOK7SQJYx6VAGCV917.png"
                  alt="Flowering dahlia plant in coconut coir pot"
                  width={200}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
              <p className="text-sm text-gray-600 text-center transition-all duration-300 group-hover:text-gray-900 group-hover:font-semibold">
                Flowers, fruits, tree seedlings and ornamentals
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
              <div className="overflow-hidden rounded-lg mb-3">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-5A6cn33ZYmE2MISV0TVvAgwbfGSibr.png"
                  alt="Multiple coconut coir pots arranged in rows"
                  width={200}
                  height={200}
                  className="w-full h-48 object-cover rounded-lg transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
              <p className="text-sm text-gray-600 text-center transition-all duration-300 group-hover:text-gray-900 group-hover:font-semibold">
                Crate for small pots
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Materials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Materials</h2>
            <p className="text-xl text-gray-600">Used in bringing our coir pots to life</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Cocopeat Blocks */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
              <div className="h-64 overflow-hidden">
                <Image
                  src="/compressed-brown-cocopeat-blocks-stacked-together.jpg"
                  alt="Cocopeat blocks stacked together"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
              <div className="p-6 transition-colors duration-300 group-hover:bg-green-50">
                <h3 className="text-2xl font-bold text-green-700 mb-4 transition-all duration-300 group-hover:text-green-800 group-hover:scale-105">
                  Cocopeat Blocks
                </h3>
                <p className="text-gray-700 leading-relaxed transition-colors duration-300 group-hover:text-gray-900">
                  Compressed and easy to transport, our cocopeat blocks expand into a rich, moisture-retentive growing
                  medium ideal for nurseries, greenhouses, and hydroponic systems.
                </p>
              </div>
            </div>

            {/* Loose Cocopeat */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
              <div className="h-64 overflow-hidden">
                <Image
                  src="/dark-brown-loose-cocopeat-soil-texture-close-up.jpg"
                  alt="Loose cocopeat ready for use"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
              <div className="p-6 transition-colors duration-300 group-hover:bg-green-50">
                <h3 className="text-2xl font-bold text-green-700 mb-4 transition-all duration-300 group-hover:text-green-800 group-hover:scale-105">
                  Loose Cocopeat
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed transition-colors duration-300 group-hover:text-gray-900">
                  Ready-to-use loose cocopeat offers convenience and consistency for growers who demand immediate
                  application.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2 transition-transform duration-300 group-hover:translate-x-1">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0 transition-all duration-300 group-hover:text-green-700 group-hover:scale-110" />
                    <span className="text-gray-700 transition-colors duration-300 group-hover:text-gray-900">
                      Perfect for potting mixes and soil conditioning
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Coir */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
              <div className="h-64 overflow-hidden">
                <Image
                  src="/natural-coconut-coir-fibers-light-brown-texture.jpg"
                  alt="Natural coir fibers"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
              <div className="p-6 transition-colors duration-300 group-hover:bg-green-50">
                <h3 className="text-2xl font-bold text-green-700 mb-4 transition-all duration-300 group-hover:text-green-800 group-hover:scale-105">
                  Coir
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed transition-colors duration-300 group-hover:text-gray-900">
                  From coir fibre to coir pith, our coir range supports erosion control, horticulture, and industrial
                  applications.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2 transition-transform duration-300 group-hover:translate-x-1">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0 transition-all duration-300 group-hover:text-green-700 group-hover:scale-110" />
                    <span className="text-gray-700 transition-colors duration-300 group-hover:text-gray-900">
                      Durable and versatile
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 transition-transform duration-300 group-hover:translate-x-1">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0 transition-all duration-300 group-hover:text-green-700 group-hover:scale-110" />
                    <span className="text-gray-700 transition-colors duration-300 group-hover:text-gray-900">
                      Natural alternative to synthetic materials
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Fuel Pellets */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
              <div className="h-64 overflow-hidden">
                <Image
                  src="/biomass-fuel-pellets-burning-with-orange-flames.jpg"
                  alt="Fuel pellets burning"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
              </div>
              <div className="p-6 transition-colors duration-300 group-hover:bg-green-50">
                <h3 className="text-2xl font-bold text-green-700 mb-4 transition-all duration-300 group-hover:text-green-800 group-hover:scale-105">
                  Fuel Pellets
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed transition-colors duration-300 group-hover:text-gray-900">
                  Our biomass fuel pellets are a clean-burning, cost-effective energy source made from coir.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2 transition-transform duration-300 group-hover:translate-x-1">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0 transition-all duration-300 group-hover:text-green-700 group-hover:scale-110" />
                    <span className="text-gray-700 transition-colors duration-300 group-hover:text-gray-900">
                      Low ash content
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 transition-transform duration-300 group-hover:translate-x-1">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0 transition-all duration-300 group-hover:text-green-700 group-hover:scale-110" />
                    <span className="text-gray-700 transition-colors duration-300 group-hover:text-gray-900">
                      High calorific value
                    </span>
                  </li>
                  <li className="flex items-start space-x-2 transition-transform duration-300 group-hover:translate-x-1">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0 transition-all duration-300 group-hover:text-green-700 group-hover:scale-110" />
                    <span className="text-gray-700 transition-colors duration-300 group-hover:text-gray-900">
                      Suitable for industrial and residential use
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Revolutionary Biodegradable Plant Pots
              </h2>
              <div className="w-24 h-1 bg-green-500 mx-auto mb-8"></div>
            </div>

            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <p className="text-xl mb-6">
                Vuna coconut coir seedling starter pots are biodegradable planting containers made from the fibrous husk
                of the coconut. The pots are used for raising new seedlings and can be planted directly into the soil
                during transplanting. They are also used for both indoor and outdoor gardening.
              </p>

              <p className="mb-6">
                The coconut coir pots offer many benefits to your plants and environment compared to the traditional
                plastic pots. Vuna coconut plant starter pots are made in Kenya using locally available coconut coir,
                the primary raw material, which is sourced from the coastal region in the Country.
              </p>

              <p className="mb-8">
                Vuna coconut coir plant pots are an excellent choice for seedling propagation and gardening because the
                coconut fiber offers many benefits to plants compared to many other options for starting new plants. If
                you want to start an eco-friendly way to approach your farming and gardening, Vuna Coir pots are a great
                place to start and soon see enhanced results that are far beyond what you've experienced with other
                types of starter pots.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Vuna Coconut Coir Pots?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the difference that sustainable, natural materials make for your plants and the environment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Biodegradability</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vuna coconut coir pots are completely biodegradable. They are made from natural fiber and will return
                  easily to the earth once they break down. This means that you can plant the seedlings with these pots
                  into the ground when you're ready to transplant your plants or to an outdoor garden or larger pots.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  This minimizes the trauma to the plant, allowing it to keep its root system intact. You don't need to
                  worry about tangled roots or stunted growth when you're working with pots made from coconut coir.
                </p>
              </div>
              <div className="bg-green-100 rounded-lg p-8 text-center">
                <Recycle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-green-800 mb-2">Zero Waste</h4>
                <p className="text-green-700">Plant directly in soil - no removal needed</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="bg-blue-100 rounded-lg p-8 text-center md:order-1">
                <Droplets className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-blue-800 mb-2">Perfect Water Balance</h4>
                <p className="text-blue-700">Retains moisture while preventing waterlogging</p>
              </div>
              <div className="md:order-2">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Permeability</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vuna coconut fiber plant pots allow air, water, and even roots to permeate their shells. The coir
                  holds water well, keeping your plants moist as they're starting to emerge. However, the coir does not
                  retain an excessive amount of moisture and thus preventing waterlogging.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  As the air and water are diffused through the pot's material, the roots will begin to work their way
                  through the pot. This creates an excellent environment for new plants because the roots can breathe,
                  easily access water, and expand without straining.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Sustainability</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Coco coir is a very sustainable material. A single coconut tree can produce about 150 coconuts in a
                  year. Coconut trees usually produce their first fruit when they're 5 or 6 years old and reach maximum
                  production after 15 to 20 years. The tree can live for 60 to 80 years in total.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  This makes it easy to produce numerous coir products without harming the environment. In fact, coconut
                  trees even benefit the environment by reducing carbon dioxide emissions.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Nearly every part of the coconut tree is useful in some way, from the edible flesh and the nourishing
                  oil to the medicinal flowers. This is an excellent tree to promote.
                </p>
              </div>
              <div className="bg-green-100 rounded-lg p-8 text-center">
                <Leaf className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h4 className="text-lg font-semibold text-green-800 mb-2">60-80 Year Lifespan</h4>
                <p className="text-green-700">150 coconuts per tree annually</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How to Use Vuna Coconut Coir Pots</h2>
              <p className="text-xl text-gray-600">Simple steps for successful seedling raising and gardening</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((step, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 leading-relaxed">{step}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 p-6 bg-blue-50 rounded-lg">
              <h4 className="text-lg font-semibold text-blue-900 mb-3">Pro Tips:</h4>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Adjust soil pH if your plants need acidic or alkaline conditions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Add extra magnesium and calcium as coir tends to retain these nutrients</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>Perfect for use inside terra cotta pots to improve moisture retention</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pot Sizes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Available Pot Sizes</h2>
              <p className="text-xl text-gray-600">Choose the perfect size for your planting needs</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {potSizes.map((pot, index) => (
                <Card key={index} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8 text-center">
                    <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-2xl font-bold text-green-700">{pot.model}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">{pot.model} Size</h3>
                    <div className="space-y-3 text-gray-600 mb-6">
                      <div className="flex justify-between">
                        <span>Height:</span>
                        <span className="font-medium">{pot.height}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Top Diameter:</span>
                        <span className="font-medium">{pot.diameter.top}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Bottom Diameter:</span>
                        <span className="font-medium">{pot.diameter.bottom}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Capacity:</span>
                        <span className="font-medium">{pot.capacity}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mb-6">{pot.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-2xl mx-auto">
                <h4 className="text-lg font-semibold text-yellow-800 mb-2">Special Offer for 3G Size</h4>
                <p className="text-yellow-700">
                  For better handling of size 3G, we offer an optional metallic wire mesh organizer. The organizer is
                  reusable and can be recycled.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nourishment Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Natural Plant Nourishment</h2>
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Coco coir has a neutral pH value that's typically between 5.2 and 6.8. This makes it a versatile choice
              for plants of nearly any variety. The coir is also rich in nutrients like iron, potassium, copper, and
              zinc.
            </p>
            <p className="text-lg text-green-100 mb-8">
              Coir's high cation exchange rate allows it to readily supply these nutrients to plants that it comes into
              contact with, ensuring your seedlings get the best possible start in life.
            </p>
            <div className="grid md:grid-cols-4 gap-6 mt-12">
              {["Iron", "Potassium", "Copper", "Zinc"].map((nutrient, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <Heart className="w-8 h-8 text-green-300 mx-auto mb-2" />
                  <h4 className="font-semibold">{nutrient}</h4>
                  <p className="text-sm text-green-200">Essential nutrient</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Start Your Eco-Friendly Gardening Journey Today</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of gardeners who have made the switch to sustainable, biodegradable plant pots
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 px-8 py-3 text-lg font-semibold">
                  Contact Us for Orders
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
