import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const getAdminPersonWithEmails = () => {
  const navigate = useNavigate();
  const [personsWithEmails, setPersonsWithEmails] = useState([
    {
      _id: "1",
      email: "",
      secret: "",
      emailConfirmed: false,
    },
  ]);
  useEffect(() => {
    fetch(`/api/admin/personsWithEmails`)
      .then((x) => {
        if (x.status === 401) {
          navigate("/login"); //TODO: move this 401 check into useAuthContext?
        }
        return x.json();
      })
      .then((t) => {
        setPersonsWithEmails(t);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return { personsWithEmails, setPersonsWithEmails };
};


const deletePersonWithEmail = (personWithEmailId: string) => {
  fetch("/api/admin/personsWithEmails", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      _id: personWithEmailId,
    }),
  }).then((x) => {
    if (x.status === 204) {
      return true;
    }
    return false;
  });
};

const getAdminPaints = () => {
  const navigate = useNavigate();
  const [paintChips, setPaintChips] = useState([
    {
      _id: "1",
      brand: "",
      email: "",
      emailConfirmed: false,
      emailRef: "",
      imageName: "",
      name: "",
      quantity: "",
      rgb: "",
      sheen: "",
      zipCode: "",
    },
  ]);
  useEffect(() => {
    fetch(`/api/admin/paints?zip=12345`)
      .then((x) => {
        if (x.status === 401) {
          navigate("/login"); //TODO: move this 401 check into useAuthContext?
        }
        return x.json();
      })
      .then((t) => {
        setPaintChips(t);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  return { paintChips, setPaintChips };
};

export {
  GetAdminMessages,
  deleteMessage,
  getAdminPersonWithEmails,
  deletePersonWithEmail,
  updateEmailConfirmed,
  getAdminPaints,
};
