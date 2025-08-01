import React from "react";
import Template from "./Template";

const DeletePolicy: React.FC = () => (
  <Template>
    <main className="py-16 px-4 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-semibold text-white mb-6">
          Account Deletion Policy
        </h1>
        <p className="text-blue-100 text-lg md:text-xl mb-8 leading-relaxed">
          You may choose to delete your account on the Platform (Vitty) and any
          information associated with it, at any point in time. Such a request for
          deletion must be sent in writing to{" "}
          <a
            href="mailto:dscvit.vitty@gmail.com"
            className="underline text-blue-300 hover:text-blue-200"
          >
            dscvit.vitty@gmail.com
          </a>
          .
        </p>
        <p className="text-blue-100 text-lg md:text-xl mb-8 leading-relaxed">
          In the event that you make a request for deletion of your account or
          data, you will no longer be able to access the Platform and/or use the
          Services. We reserve the right to not provide any Services through the
          Platform. We may delete your information (Personal or otherwise) or
          de-identify it so that it is anonymous and no longer attributable to
          you. Notwithstanding anything contained in the Privacy Policy, we may
          retain some or all of your information in accordance with our policies
          and/or requirements under applicable law.
        </p>
        <p className="text-blue-100 text-lg md:text-xl mb-8">
          <strong>Contact for Account Deletion:</strong>{" "}
          <a
            href="mailto:dscvit.vitty@gmail.com"
            className="underline text-blue-300 hover:text-blue-200"
          >
            dscvit.vitty@gmail.com
          </a>
        </p>
        <p className="text-base text-blue-200 mb-8">
          For more details, please see our{" "}
          <a
            href="https://www.dscvit.com/privacy-policy.html"
            className="underline text-blue-300 hover:text-blue-200"
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </main>
  </Template>
);

export default DeletePolicy;
