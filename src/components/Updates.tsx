// EDIT YOUR UPDATE HERE.
// To hide the box, comment out the message line with //.
// To show it again, remove those // characters.
// You can add more message lines inside this list if needed.
const messages = [
  // Comment out this entire entry to hide the box.
  (
    <span>
      Due to the busy holiday season, orders may take longer than usual.
      <br />
      New orders may be refused when staff capacity is overloaded{" "}
      <b><u>without notice.</u></b>
      <br />
      Holiday hours may be subject to change{" "}
      <b><u>without notice.</u></b>
      <br />
      Thank you for your understanding, happy holidays!
    </span>
  ),
];

const Updates = () => {
  if (messages.length === 0) return null;

  return (
    <section aria-label="Restaurant updates" className="bg-white pt-24 pb-16">
      <div className="container-custom">
        <div className="rounded-lg border border-ming-red/30 bg-ming-red/5 px-6 py-5 text-center">
          <h2 className="font-serif text-xl font-bold text-ming-red mb-2">Updates</h2>
          <div className="space-y-2 text-ming-black whitespace-pre-line break-words">
            {messages.map((message, index) => <p key={index}>{message}</p>)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Updates;
