let App = {
  data: function () {
    return {
      users: [
        {
          id: 1,
          name: "Ali",
          email: `ali@gmail.com`,
          city: `Cairo`,
          salary: 5000,
        },
        {
          id: 2,
          name: "Yasser",
          email: `yasser@gmail.com`,
          city: `Giza`,
          salary: 7000,
        },
        {
          id: 3,
          name: "Mohammed",
          email: `mohammed@gmail.com`,
          city: `Cairo`,
          salary: 8000,
        },
        {
          id: 5,
          name: "Khaled",
          email: `khaled@gmail.com`,
          city: `Giza`,
          salary: 10000,
        },
        {
          id: 6,
          name: "Ahmed",
          email: `ahmed@gmail.com`,
          city: `Tanta`,
          salary: 9000,
        },
      ],
      val: `All`,
    };
  },

  computed: {
    filterUsers() {
      if (this.val === `All`) return this.users;
      return this.users.filter((u) => u.city === this.val);
    },
  },
};

Vue.createApp(App).mount(`#App`);
