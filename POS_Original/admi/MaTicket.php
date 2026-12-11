<?php

namespace Admi;

/**
 * MaTicket
 *
 * @Table(name="ma_ticket")
 * @Entity
 */
class MaTicket
{
    public function getASClassName()
    {
        return 'db.iceBoss.MaTicket';
    }  

    /**
     * @var string $folio
     *
     * @Column(name="folio", type="string", length=9, nullable=false)
     * @Id
     */
    public $folio;
	
    /**
     * @var string $cveCte
     *
     * @Column(name="cve_cte", type="string", length=6, nullable=true)
     */
    public $cveCte;
    
    /**
     * @var string $cveVnd
     *
     * @Column(name="cve_vnd", type="string", length=8, nullable=true)
     */
    public $cveVnd;

    /**
     * @var string $macAddr
     *
     * @Column(name="mac_addr", type="string", length=20, nullable=true)
     */
    public $macAddr;
    
    /**
     * @var Zend_Date $fecha
     *
     * @Column(name="fecha", type="datetime", nullable=true)
     */
    public $fecha;

    /**
     * @var string $status
     *
     * @Column(name="status", type="string", length=1, nullable=true)
     */
    public $status;

    /**
     * @var decimal $pagoEfec
     *
     * @Column(name="pago_efec", type="decimal", nullable=true)
     */
    public $pagoEfec;
    
    /**
     * @var decimal $pagoVale
     *
     * @Column(name="pago_vale", type="decimal", nullable=true)
     */
    public $pagoVale;
    
    /**
     * @var decimal $pagoTC
     *
     * @Column(name="pago_tc", type="decimal", nullable=true)
     */
    public $pagoTC;
    
    /**
     * @var decimal $pagoCh
     *
     * @Column(name="pago_ch", type="decimal", nullable=true)
     */
    public $pagoCh;
    
    /**
     * @var decimal $pagoCre
     *
     * @Column(name="pago_cre", type="decimal", nullable=true)
     */
    public $pagoCre;
    
    /**
     * @var string $cantidadLetra
     *
     * @Column(name="cantidad_letra", type="string", length=250, nullable=true)
     */
    public $cantidadLetra;

    /**
     * @var string $servicio
     *
     * @Column(name="servicio", type="string", length=1, nullable=true)
     */
    public $servicio;
    
    /**
     * @var string $cveAlm
     *
     * @Column(name="cve_alm", type="string", length=4, nullable=true)
     */
    public $cveAlm;
    
    /**
     * @var string $folApl
     *
     * @Column(name="fol_apl", type="string", length=9, nullable=true)
     */
    public $folApl;

    /**
     * @var string $folTc
     *
     * @Column(name="fol_tc", type="string", length=25, nullable=true)
     */
    public $folTc;
    
    /**
     * @var string $cveBanco
     *
     * @Column(name="cve_banco", type="string", length=10, nullable=true)
     */
    public $cveBanco;

    /**
     * @var string $random
     *
     * @Column(name="random", type="string", length=6, nullable=true)
     */
    public $random;
    
    /**
     * @var string $datAlter
     *
     * @Column(name="dat_alter", type="string", length=6, nullable=true)
     */
    public $datAlter;
    
    /**
     * @var string $cveAlms
     *
     * @Column(name="cve_alms", type="string", length=11, nullable=true)
     */
    public $cveAlms;
    
    /**
     * @var string $cvePrp
     *
     * @Column(name="cve_prp", type="string", length=8, nullable=true)
     */
    public $cvePrp;    
    
    /**
     * @var string $pagoReal
     *
     * @Column(name="pago_real", type="string", length=100, nullable=true)
     */
    public $pagoReal;
    
    /**
     * @var decimal $total
     *
     * @Column(name="total", type="decimal",  nullable=true)
     */
    public $total;
    
    /**
     * @var string $tipPre
     *
     * @Column(name="tip_pre", type="string", length=8, nullable=true)
     */
    public $tipPre;
    
    public $socio;
    public $articulos;
    public $vales;
    public $cliente;
    
    public $pre_caj;
    public $pre_pza;
    public $pre_abo;
    
    
    /**
     * @return string $tipPre
     */
    public function getTipPre() {
        return $this->tipPre;
    }
    
    /**
     * @param string $tipPre
     */
    public function setTipPre($tipPre) {
        $this->tipPre = $tipPre;
    }    
    
    /**
	 * @return decimal $total
	 */
	public function getTotal() {
		return $this->total;
	}

	/**
	 * @param decimal $total
	 */
	public function setTotal($total) {
		$this->total = $total;
	}

	/**
	 * @return decimal $pagoCh
	 */
	public function getPagoCh() {
		return $this->pagoCh;
	}

	/**
	 * @param decimal $pagoCh
	 */
	public function setPagoCh($pagoCh) {
		$this->pagoCh = $pagoCh;
	}

	/**
	 * @return string $pagoReal
	 */
	public function getPagoReal() {
		return $this->pagoReal;
	}

	/**
	 * @param string $pagoReal
	 */
	public function setPagoReal($pagoReal) {
		$this->pagoReal = $pagoReal;
	}

	/**
	 * @return decimal $pagoCre
	 */
	public function getPagoCre() {
		return $this->pagoCre;
	}

	/**
	 * @param decimal $pagoCre
	 */
	public function setPagoCre($pagoCre) {
		$this->pagoCre = $pagoCre;
	}

	/**
     * Set folio
     *
     * @param string $folio
     */
    public function setFolio($folio)
    {
        $this->folio = $folio;
    }

    /**
     * Get folio
     *
     * @return string $folio
     */
    public function getFolio()
    {
        return $this->folio;
    }

	/**
     * Set cveCte
     *
     * @param string $cveCte
     */
    public function setCveCte($cveCte)
    {
        $this->cveCte = $cveCte;
    }

    /**
     * Get cveCte
     *
     * @return string $cveCte
     */
    public function getCveCte()
    {
        return $this->cveCte;
    }
    
    /**
     * Set cveVnd
     *
     * @param string $cveVnd
     */
    public function setCveVnd($cveVnd)
    {
        $this->cveVnd = $cveVnd;
    }

    /**
     * Get cveVnd
     *
     * @return string $cveVnd
     */
    public function getCveVnd()
    {
        return $this->cveVnd;
    }

    /**
     * Set macAddr
     *
     * @param string $macAddr
     */
    public function setMacAddr($macAddr)
    {
        $this->macAddr = $macAddr;
    }

    /**
     * Get macAddr
     *
     * @return string $macAddr
     */
    public function getMacAddr()
    {
        return $this->macAddr;
    }

	/**
     * Set fecha
     *
     * @param Zend_Date $fecha
     */
    public function setFecha($fecha)
    {
        $this->fecha = $fecha;
    }

    /**
     * Get fecha
     *
     * @return Zend_Date $fecha
     */
    public function getFecha()
    {
        return $this->fecha;
    }
    
    /**
     * Set status
     *
     * @param string $status
     */
    public function setStatus($status)
    {
        $this->status = $status;
    }

    /**
     * Get status
     *
     * @return string $status
     */
    public function getStatus()
    {
        return $this->status;
    }

    /**
     * Set pagoEfec
     *
     * @param decimal $pagoEfec
     */
    public function setPagoEfec($pagoEfec)
    {
        $this->pagoEfec = $pagoEfec;
    }

    /**
     * Get pagoEfec
     *
     * @return decimal $pagoEfec
     */
    public function getPagoEfec()
    {
        return $this->pagoEfec;
    }

   	/**
     * Set pagoVale
     *
     * @param decimal $pagoVale
     */
    public function setPagoVale($pagoVale)
    {
        $this->pagoVale = $pagoVale;
    }

    /**
     * Get pagoVale
     *
     * @return decimal $pagoVale
     */
    public function getPagoVale()
    {
        return $this->pagoVale;
    }
    
   	/**
     * Set pagoTC
     *
     * @param decimal $pagoTC
     */
    public function setPagoTC($pagoTC)
    {
        $this->pagoTC = $pagoTC;
    }

    /**
     * Get pagoTC
     *
     * @return decimal $pagoTC
     */
    public function getPagoTC()
    {
        return $this->pagoTC;
    }
    /**
     * Set cantidadLetra
     *
     * @param string $cantidadLetra
     */
    public function setCantidadLetra($cantidadLetra)
    {
        $this->cantidadLetra = $cantidadLetra;
    }

    /**
     * Get cantidadLetra
     *
     * @return string $cantidadLetra
     */
    public function getCantidadLetra()
    {
        return $this->cantidadLetra;
    }

    /**
     * Set servicio
     *
     * @param string $servicio
     */
    public function setServicio($servicio)
    {
        $this->servicio = $servicio;
    }

    /**
     * Get servicio
     *
     * @return string $servicio
     */
    public function getServicio()
    {
        return $this->servicio;
    }

    /**
     * Set cveAlm
     *
     * @param string $cveAlm
     */
    public function setCveAlm($cveAlm)
    {
        $this->cveAlm = $cveAlm;
    }

    /**
     * Get cveAlm
     *
     * @return string $cveAlm
     */
    public function getCveAlm()
    {
        return $this->cveAlm;
    }

    /**
     * Set folApl
     *
     * @param string $folApl
     */
    public function setFolApl($folApl)
    {
        $this->folApl = $folApl;
    }

    /**
     * Get folApl
     *
     * @return string $folApl
     */
    public function getFolApl()
    {
        return $this->folApl;
    }

    /**
     * Set folTc
     *
     * @param string $folTc
     */
    public function setFolTc($folTc)
    {
        $this->folTc = $folTc;
    }

    /**
     * Get folTc
     *
     * @return string $folTc
     */
    public function getFolTc()
    {
        return $this->folTc;
    }

    /**
     * Set cveBanco
     *
     * @param string $cveBanco
     */
    public function setCveBanco($cveBanco)
    {
        $this->cveBanco = $cveBanco;
    }

    /**
     * Get cveBanco
     *
     * @return string $cveBanco
     */
    public function getCveBanco()
    {
        return $this->cveBanco;
    }
    
	/**
     * Set random
     *
     * @param string $random
     */
    public function setRandom($random)
    {
        $this->random = $random;
    }

    /**
     * Get random
     *
     * @return string $random
     */
    public function getRandom()
    {
        return $this->random;
    }
    
    /**
     * Set datAlter
     *
     * @param string $datAlter
     */
    public function setDatAlter($datAlter)
    {
    	$this->datAlter = $datAlter;
    }
    
    /**
     * Get datAlter
     *
     * @return string $datAlter
     */
    public function getDatAlter()
    {
    	return $this->datAlter;
    }
    
    /**
     * Set cveAlms
     *
     * @param string $cveAlms
     */
    public function setCveAlms($cveAlms)
    {
    	$this->cveAlms = $cveAlms;
    }
    
    /**
     * Get cveAlms
     *
     * @return string $cveAlms
     */
    public function getCveAlms()
    {
    	return $this->cveAlms;
    }
    
    /**
     * Set cvePrp
     *
     * @param string $cvePrp
     */
    public function setCvePrp($cvePrp)
    {
    	$this->cvePrp = $cvePrp;
    }
    
    /**
     * Get cvePrp
     *
     * @return string $cvePrp
     */
    public function getCvePrp()
    {
    	return $this->cvePrp;
    }
    
}