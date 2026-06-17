import React from 'react'

const FAQ = () => {
    return (
        <div className='md:pt-2 pt-35 max-w-[1400px] mx-auto px-10 bg-orange-300 h-fit mt-30 rounded-4xl '>
            <div className='p-10 text-5xl text-bold rounded-4xl '>FAQ'S</div>

            <ol className='space-y-5 pl-20 pb-3 '>

                <li>
                    <h1>1.Do you affer home delivery?</h1>
                    <p>Yes, we provide fast and reliable home delivery services.</p>
                </li>
                <li>
                    <h1>2. What are your opening hours?</h1>
                    <p>We are open from 9:00 AM to 10:00 PM every day.</p>
                </li>
                <li>
                    <h1>3. Are your ingredients fresh?</h1>
                    <p>Yes, we use fresh and high-quality ingredients in all our dishes.</p>
                </li>
                <li>
                    <h1>4. Can I place an order online?</h1>
                    <p>Yes, you can easily place your order through our website.</p>
                </li>
                <li>
                    <h1>5. Do you offer vegetarian options?</h1>
                    <p>Yes, we have a wide variety of vegetarian dishes available.</p>
                </li>
                <li>
                    <h1>6. How long does delivery take?</h1>
                    <p>Delivery usually takes 30–45 minutes depending on your location.</p>
                </li>
                <li>
                    <h1>7. Can I cancel my order?</h1>
                    <p>Yes, orders can be cancelled before they are prepared.</p>
                </li>
            </ol>
        </div>
    )
}

export default FAQ
