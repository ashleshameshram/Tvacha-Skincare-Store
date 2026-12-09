import FreshGelCleanser from '../assets/FreshGelCleanser.png'
import CloudCleanser from '../assets/CloudCleanser.png'
import RoseCleanser from '../assets/RoseCleanser.png'
import NeemCleanser from '../assets/NeemCleanser.png'
import VitCSerum from '../assets/VitCSerum.png'
import NiacinamideSerum from '../assets/NiacinamideSerum.png'
import SaffronSerum from '../assets/SaffronSerum.png'
import HydraDropSerum from '../assets/HydraDropSerum.png'
import DewDropMoisturizer from '../assets/DewDropMoisturizer.png'
import BarrierMoisturizer from '../assets/BarrierMoisturizer.jpeg'
import HydraGelMoisturizer from '../assets/HydraGelMoisturizer.jpeg'
import ButterrichMoisturizer from '../assets/ButterrichMoisturizer.jpeg'
import SunShield from '../assets/SunShield.jpeg'
import GlowGuardSunscreen from '../assets/GlowGuardSunscreen.jpeg'
import SheerShieldSunscreen from '../assets/SheerShieldSunscreen.jpeg'
import RoseSleepingMask from '../assets/RoseSleepingMask.jpeg'
import HaldiGlowMask from '../assets/HaldiGlowMask.jpeg'
import MultaniMask from '../assets/MultaniMask.jpeg'
import TurmericMask from '../assets/TurmericHoneyMask.jpeg'
import KokumSheaLipBalm from '../assets/KokumSheaLipBalm.jpeg'
import CherryTintLipBalm from '../assets/CherryTintLipBalm.jpeg'
import kit1 from '../assets/Kit1.jpeg'
import kit2 from '../assets/Kit2.jpeg'

const products = [
    {
        id: 1,
        name: "Fresh Start Gel Cleanser",
        category: "Cleansers",
        price: 299,
        badge:"Bestseller",
        image: FreshGelCleanser,
        description: "A gentle daily gel cleanser that lifts dirt and excess oil without leaving skin tight.",
        ingredients: ["Neem", "Salicylic acid", "Aloe"],
        howToUse: "Massage onto damp skin for 30 seconds, then rinse with water. Use morning and night.",
    },
    {
        id: 2,
        name: "Cloud Foam Face Wash",
        category: "Cleansers",
        price: 249,
        badge: "",
        image: CloudCleanser,
        description: "A soft, airy foam that cleans gently and leaves skin feeling fresh and comfortable.",
        ingredients: ["Aloe", "Oat", "Glycerin"],
        howToUse: "Pump into wet hands, lather and wash your face. Rinse well.",
    },
    {
        id: 3,
        name: "Neem Tulsi Gel Cleanser",
        category: "Cleansers",
        price: 299,
        badge: "Bestseller",
        image: NeemCleanser,
        description: "A gentle gel cleanser with neem and tulsi that washes away dirt and oil without leaving skin tight.",
        ingredients: ["Neem", "Tulsi", "Glycerin"],
        howToUse: "Massage a coin-sized amount onto damp skin for 30 seconds, then rinse with water. Use morning and night."
    },
    {
        id: 4,
        name: "Rose Milk Foaming Face Wash",
        category: "Cleansers",
        price: 349,
        badge: "",
        image: RoseCleanser,
        description: "A soft foaming wash with rose water and milk proteins for a clean, fresh and soft feel.",
        ingredients: ["Rose water", "Milk proteins", "Aloe"],
        howToUse: "Lather a small amount in wet hands, massage on face, and rinse well. Use twice daily."
    }, 
    { 
        id: 5, 
        name: "Glow Up Vitamin C Serum", 
        category: "Serums", 
        price: 499, 
        badge: "Bestseller", 
        image: VitCSerum,
        description: "A lightweight daily serum with 10% Vitamin C to brighten dull skin and even out tone.",
        ingredients: ["Vitamin C", "Hyaluronic acid", "Aloe"],
        howToUse: "Apply 3-4 drops after cleansing, then follow with moisturizer and sunscreen." 
    },
    { 
        id: 6, 
        name: "Hydra Drop Serum", 
        category: "Serums", 
        price: 449, 
        badge: "", 
        image: HydraDropSerum,
        description: "A water-light serum that gives skin an instant drink of hydration.",
        ingredients: ["Hyaluronic acid", "Glycerin", "Panthenol"],
        howToUse: "Apply 3-4 drops on damp skin and pat in. Use morning and night." 
    },
    { 
        id: 7, 
        name: "Clear Skin Niacinamide Serum", 
        category: "Serums", 
        price: 399, 
        badge: "New", 
        image: NiacinamideSerum,
        description: "A 5% Niacinamide serum that helps balance oil and refine the look of pores.",
        ingredients: ["Niacinamide", "Zinc", "Aloe"],
        howToUse: "Apply 3-4 drops on clean skin, once or twice a day." 
    },
    {
        id: 8,
        name: "Saffron Radiance Serum",
        category: "Serums",
        price: 649,
        badge: "New",
        image: SaffronSerum,
        description: "A silky serum with saffron and rose extract for a fresh, radiant-looking complexion.",
        ingredients: ["Saffron extract", "Rose extract", "Hyaluronic acid"],
        howToUse: "Apply 3-4 drops on clean skin at night, then follow with moisturiser."
    },
    { 
        id: 10, 
        name: "Dew Drop Gel Cream", 
        category: "Moisturizers", 
        price: 349, 
        badge: "Bestseller", 
        image: DewDropMoisturizer,
        description: "An oil-free gel cream that keeps skin hydrated and dewy all day without feeling heavy.",
        ingredients: ["Aloe", "Squalane", "Hyaluronic acid"],
        howToUse: "Take a pea-sized amount and smooth over face and neck after serum." 
    },
    { 
        id: 11, 
        name: "Barrier Boost Moisturizer", 
        category: "Moisturizers", 
        price: 399, 
        badge: "", 
        image: BarrierMoisturizer,
        description: "A richer cream that helps support and comfort the skin barrier.",
        ingredients: ["Ceramides", "Shea butter", "Panthenol"],
        howToUse: "Apply a thin layer to face and neck, morning and night."
    },
    {
        id: 12,
        name: "Aloe Hydra Gel Moisturiser",
        category: "Moisturizers",
        price: 399,
        badge: "New",
        image: HydraGelMoisturizer,
        description: "A lightweight, non-sticky gel with aloe vera for all-day hydration. Great for oily and combination skin.",
        ingredients: ["Aloe vera", "Hyaluronic acid", "Cucumber extract"],
        howToUse: "Apply an even layer on clean face and neck after serum. Use morning and night."
    },
    {
        id: 13,
        name: "Kokum Butter Rich Cream",
        category: "Moisturizers",
        price: 499,
        badge: "",
        image: ButterrichMoisturizer,
        description: "A creamy moisturiser with kokum butter and shea to keep dry skin soft and comfortable.",
        ingredients: ["Kokum butter", "Shea butter", "Almond oil"],
        howToUse: "Warm a small amount between fingers and press onto face and neck. Best used at night."
    },
    { 
        id: 14, 
        name: "Sun Shield SPF 50", 
        category: "Sunscreens", 
        price: 449, 
        badge: "Bestseller", 
        image: SunShield,
        description: "A lightweight, non-greasy sunscreen made for everyday wear under the Indian sun.",
        ingredients: ["Zinc oxide", "Green tea", "Vitamin E"],
        howToUse: "Apply two finger-lengths to face and neck as the last step. Reapply every 2-3 hours outdoors." 
    },
    {
        id: 15,
        name: "Sheer Shield SPF 50 Sunscreen",
        category: "Sunscreens",
        price: 449,
        badge: "Bestseller",
        image: SheerShieldSunscreen,
        description: "A lightweight, no white cast sunscreen with broad spectrum SPF 50 PA++++ for daily use.",
        ingredients: ["Zinc oxide", "Aloe", "Vitamin E"],
        howToUse: "Apply two fingers' length on face and neck as the last step of your morning routine. Reapply every 2 to 3 hours in the sun."
    },
    {
        id: 16,
        name: "Glow Guard Tinted SPF 40",
        category: "Sunscreens",
        price: 549,
        badge: "New",
        image: GlowGuardSunscreen,
        description: "A sunscreen with a light tint that evens out the look of skin while protecting from the sun.",
        ingredients: ["Zinc oxide", "Iron oxides", "Niacinamide"],
        howToUse: "Apply evenly on clean, moisturised skin every morning. Reapply during the day when outdoors."
    },
    { 
        id: 17, 
        name: "Haldi Glow Clay Mask", 
        category: "Masks", 
        price: 329, 
        badge: "New", 
        image: HaldiGlowMask,
        description: "A weekly clay mask with turmeric that leaves skin feeling clean and smooth.",
        ingredients: ["Turmeric", "Kaolin clay", "Honey"],
        howToUse: "Apply a thin layer, leave for 10 minutes, then rinse. Use once or twice a week." 
    },
    { 
        id: 18, 
        name: "Rose Sleeping Mask", 
        category: "Masks", 
        price: 379, 
        badge: "", 
        image: RoseSleepingMask,
        description: "An overnight mask that leaves skin soft and plump by morning.",
        ingredients: ["Rose water", "Glycerin", "Squalane"],
        howToUse: "Apply as the last step at night and rinse in the morning." 
    },
    {
        id: 19,
        name: "Multani Mitti Detox Mask",
        category: "Masks",
        price: 329,
        badge: "",
        image: MultaniMask,
        description: "A classic clay mask with multani mitti and rose water to deep clean and refresh oily skin.",
        ingredients: ["Multani mitti", "Rose water", "Neem"],
        howToUse: "Apply a thin layer on clean face, leave for 10 minutes, then rinse with lukewarm water. Use 1-2 times a week."
    },
    {
        id: 20,
        name: "Turmeric Honey Glow Mask",
        category: "Masks",
        price: 379,
        badge: "Bestseller",
        image: TurmericMask,
        description: "A warm, soothing mask with turmeric and honey for a soft, glowing finish.",
        ingredients: ["Turmeric", "Honey", "Yogurt extract"],
        howToUse: "Apply on clean, damp skin, leave for 10 to 15 minutes, then rinse gently. Use once a week."
    },
    { 
        id: 21, 
        name: "Starter Routine Kit", 
        category: "Kits", 
        price: 799, 
        badge: "New", 
        image: kit1,
        description: "Your 3-step routine in one box: cleanser, serum and moisturizer.",
        ingredients: ["Gel Cleanser", "Vitamin C Serum", "Gel Cream"],
        howToUse: "Cleanse, apply serum, then moisturize. Morning and night." 
    },
    { 
        id: 22, 
        name: "Glow Duo Kit", 
        category: "Kits", 
        price: 849, 
        badge: "", 
        image: kit2,
        description: "Your morning glow pair: Vitamin C Serum plus Sun Shield SPF 50.",
        ingredients: ["Vitamin C Serum", "Sun Shield SPF 50"],
        howToUse: "Use the serum first, then finish with sunscreen every morning." 
    },
    {
        id: 23,
        name: "Kokum Shea Lip Balm",
        category: "Lip Care",
        price: 199,
        badge: "",
        image: KokumSheaLipBalm,
        description: "A nourishing lip balm with kokum butter and shea that keeps lips soft and smooth.",
        ingredients: ["Kokum butter", "Shea butter", "Vitamin E"],
        howToUse: "Apply on lips whenever they feel dry, especially before bed."
    },
    {
        id: 24,
        name: "Cherry Tint Lip Butter",
        category: "Lip Care",
        price: 249,
        badge: "New",
        image: CherryTintLipBalm,
        description: "A hydrating lip butter with a sheer cherry tint for a natural, healthy color.",
        ingredients: ["Cherry extract", "Shea butter", "Jojoba oil"],
        howToUse: "Swipe on lips as needed through the day. Can be worn alone or over lipstick."
    }
];

export const categories = ["All","Cleansers","Serums","Moisturizers", "Sunscreens", "Masks", "Kits", "Lip Care"];
export default products;