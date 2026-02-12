import AddressLocation from "@/app/components/address/address-location";

export default function ContactUsPage() {
  return (
    <div className="grid grid-cols-12 gap-8 bg-white rounded p-4">
      <div className="col-span-12 md:col-span-7 lg:col-span-8 rounded">
        <div className="text-base font-semibold underline text-black">
          Map Location
        </div>
        <iframe
          className="w-full h-100"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2286862643846!2d106.81912097428277!3d-6.2335562610430415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e6d2d0baf5%3A0x588f7d9256cef7bf!2sJAMSOSTEK%20Tower!5e0!3m2!1sen!2sid!4v1770715817398!5m2!1sen!2sid"
        ></iframe>
      </div>
      <div className="col-span-12 sm:col-span-6 md:col-span-5 lg:col-span-4">
        <AddressLocation />
      </div>
    </div>
  );
}
