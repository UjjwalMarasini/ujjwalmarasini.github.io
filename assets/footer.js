document.currentScript.insertAdjacentHTML("beforebegin", `
  <footer class="site-footer">
    <div class="footer-content">

      <div class="footer-links">
        <a href="mailto:um@nmsu.edu">Email</a>
        <a href="https://github.com/UjjwalMarasini">GitHub</a>
        <a href="https://scholar.google.com/citations?user=TfunM1gAAAAJ&amp;hl=en">Google Scholar</a>
        <a href="https://www.linkedin.com/in/ujjwalmarasini/">LinkedIn</a>
        <a href="https://orcid.org/0009-0003-8139-9497">ORCID</a>
        <a href="teaching.html">Teaching</a>
      </div>

      <div class="footer-copyright">
        &copy; ${new Date().getFullYear()} Ujjwal Marasini
      </div>

    </div>
  </footer>
`);