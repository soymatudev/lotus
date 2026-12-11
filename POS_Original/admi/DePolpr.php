<?php

namespace Admi;

/**
 * DePolpr
 *
 * @Table(name="de_polpr")
 * @Entity
 */
class DePolpr
{
    public function getASClassName()
    {
        return 'Admi.DePolpr';
    }

    /**
     * @var string $cvePol
     *
     * @Column(name="cve_pol", type="string", length=3, nullable=false)
     * @Id
     */
    public $cvePol;

    /**
     * @var string $tipPol
     *
     * @Column(name="tip_pol", type="string", length=1, nullable=false)
     * @Id
     */
    public $tipPol;

    /**
     * @var string $clave
     *
     * @Column(name="clave", type="string", length=30, nullable=false)
     * @Id
     */
    public $clave;

    /**
     * @var string $tipMgn
     *
     * @Column(name="tip_mgn", type="string", length=1, nullable=false)
     * @Id
     */
    public $tipMgn;

    /**
     * @var decimal $importe
     *
     * @Column(name="import", type="decimal", nullable=true)
     */
    public $importe;

    /**
     * @var decimal $cveAdc
     *
     * @Column(name="cve_adc", type="string", length=6, nullable=true)
     */
    public $cveAdc;
    
    /**
     * @var decimal $fInici
     *
     * @Column(name="f_inici", type="date", nullable=true)
     */
    public $fInici;
    
    
    /**
     * @var decimal $fFinal
     *
     * @Column(name="f_final", type="date", nullable=true)
     */
    public $fFinal;
    
    
    /**
     * @var decimal $fCaptura
     *
     * @Column(name="f_captur", type="date", nullable=true)
     */
    public $fCaptura;
    
    
    /**
     * @var decimal $uCaptura
     *
     * @Column(name="u_captur", type="decimal", nullable=true)
     */
    public $uCaptura;
    
    

    /**
	 * @return the $cveAdc
	 */
	public function getCveAdc() {
		return $this->cveAdc;
	}

	/**
	 * @return the $fInici
	 */
	public function getFInici() {
		return $this->fInici;
	}

	/**
	 * @return the $fFinal
	 */
	public function getFFinal() {
		return $this->fFinal;
	}

	/**
	 * @return the $fCaptura
	 */
	public function getFCaptura() {
		return $this->fCaptura;
	}

	/**
	 * @return the $uCaptura
	 */
	public function getUCaptura() {
		return $this->uCaptura;
	}

	/**
	 * @param \Admi\decimal $cveAdc
	 */
	public function setCveAdc($cveAdc) {
		$this->cveAdc = $cveAdc;
	}

	/**
	 * @param \Admi\decimal $fInici
	 */
	public function setFInici($fInici) {
		$this->fInici = $fInici;
	}

	/**
	 * @param \Admi\decimal $fFinal
	 */
	public function setFFinal($fFinal) {
		$this->fFinal = $fFinal;
	}

	/**
	 * @param \Admi\decimal $fCaptura
	 */
	public function setFCaptura($fCaptura) {
		$this->fCaptura = $fCaptura;
	}

	/**
	 * @param \Admi\decimal $uCaptura
	 */
	public function setUCaptura($uCaptura) {
		$this->uCaptura = $uCaptura;
	}

	/**
     * Set cvePol
     *
     * @param string $cvePol
     */
    public function setCvePol($cvePol)
    {
        $this->cvePol = $cvePol;
    }

    /**
     * Get cvePol
     *
     * @return string $cvePol
     */
    public function getCvePol()
    {
        return $this->cvePol;
    }

    /**
     * Set tipPol
     *
     * @param string $tipPol
     */
    public function setTipPol($tipPol)
    {
        $this->tipPol = $tipPol;
    }

    /**
     * Get tipPol
     *
     * @return string $tipPol
     */
    public function getTipPol()
    {
        return $this->tipPol;
    }

    /**
     * Set clave
     *
     * @param string $clave
     */
    public function setClave($clave)
    {
        $this->clave = $clave;
    }

    /**
     * Get clave
     *
     * @return string $clave
     */
    public function getClave()
    {
        return $this->clave;
    }

    /**
     * Set tipMgn
     *
     * @param string $tipMgn
     */
    public function setTipMgn($tipMgn)
    {
        $this->tipMgn = $tipMgn;
    }

    /**
     * Get tipMgn
     *
     * @return string $tipMgn
     */
    public function getTipMgn()
    {
        return $this->tipMgn;
    }

    /**
     * Set importe
     *
     * @param decimal $importe
     */
    public function setImporte($importe)
    {
        $this->importe = $importe;
    }

    /**
     * Get importe
     *
     * @return decimal $importe
     */
    public function getImporte()
    {
        return $this->importe;
    }
}